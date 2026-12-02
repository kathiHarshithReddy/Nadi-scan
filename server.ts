import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isQuotaExhausted =
        msg.includes('RESOURCE_EXHAUSTED') || msg.includes('Quota exceeded');
      const isTransient =
        !isQuotaExhausted &&
        (msg.includes('503') || msg.includes('UNAVAILABLE'));
      if (!isTransient || attempt === retries) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 450 * Math.pow(2, attempt)));
    }
  }
  throw lastErr;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/interpret-answer', async (req, res) => {
    try {
      const { transcript, questionId, questionText, languageName } = req.body ?? {};
      if (!transcript || typeof transcript !== 'string') {
        res.status(400).json({ error: 'transcript is required' });
        return;
      }

      const ai = getGeminiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: `Question asked (${languageName || 'English'}): "${String(questionText || questionId || '')}"\nUser spoken answer: "${transcript.slice(0, 500)}"\n\nClassify whether the user answered yes (symptom present / poor sleep / reduced movement), no (absent / fine / normal), or unclear, plus severity.`,
          config: {
            systemInstruction:
              'You interpret short spoken health-screening responses from rural users in Indian languages or English. Always classify accurately into yes, no, or unclear. Note: for sleep quality ("how was your sleep last night?"), "bad / poor / could not sleep / restless" means answer="yes" (problem present), while "good / slept well / fine" means answer="no" (no sleep problem).',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                answer: {
                  type: Type.STRING,
                  enum: ['yes', 'no', 'unclear'],
                  description: 'yes if symptom/issue is present, no if fine/absent, unclear if ambiguous',
                },
                severity: {
                  type: Type.STRING,
                  enum: ['none', 'mild', 'moderate', 'severe'],
                },
                briefSummary: {
                  type: Type.STRING,
                  description: 'Short plain-language summary of what the user said in the target language',
                },
              },
              required: ['answer', 'severity', 'briefSummary'],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to interpret spoken answer';
      res.status(200).json({ fallback: true, answer: 'unclear', note: message });
    }
  });

  app.post('/api/explain-result', async (req, res) => {
    try {
      const {
        languageName,
        profile,
        profileKey,
        trafficLight,
        vitals,
        answers,
        reasons,
        baselineNote,
      } = req.body ?? {};

      const lang = String(languageName || 'English');
      const ai = getGeminiClient();

      const pcosPromptNote =
        profileKey === 'pcos'
          ? 'This is a Period / PCOS wellness check. Give gentle, non-diagnostic lifestyle advice featuring affordable local Indian foods (ragi, millets, leafy greens, jaggery). If 2 or more cycle/body signs are yes, clearly advise visiting an ASHA worker or PHC.'
          : '';

      const prompt = [
        `Target language: ${lang}`,
        `Person checked: ${profile}`,
        `Traffic-light screening level: ${String(trafficLight).toUpperCase()}`,
        `Measured resting heart rate: ${vitals?.heartRateBpm ?? 'unavailable'} bpm`,
        `Measured breathing rate: ${vitals?.breathingRateRpm ?? 'unavailable'} breaths/min`,
        `Stress estimate: ${vitals?.stressEstimate ?? 'unavailable'}`,
        `Reported answers: ${JSON.stringify(answers ?? [])}`,
        `Key rule triggers: ${JSON.stringify(reasons ?? [])}`,
        baselineNote ? `Baseline note: ${baselineNote}` : '',
        pcosPromptNote,
        'Return JSON with "explanation" (warm, plain words in the target language, max 3 short sentences) and "oneLineReason" (1 short line explaining why).',
      ]
        .filter(Boolean)
        .join('\n');

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: prompt,
          config: {
            systemInstruction: `You are a kind health guide for rural users. Explain results in very simple words in ${lang}, at most 3 short sentences. Never diagnose. Never name diseases. Always advise seeing a doctor or ASHA worker when result is amber or red.`,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                explanation: {
                  type: Type.STRING,
                  description: 'Warm, very simple explanation in max 3 short sentences in the target language.',
                },
                oneLineReason: {
                  type: Type.STRING,
                  description: 'One simple sentence explaining the main reason for the result.',
                },
              },
              required: ['explanation', 'oneLineReason'],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to explain result';
      res.status(200).json({ fallback: true, note: message });
    }
  });

  app.post('/api/doctor-questions', async (req, res) => {
    try {
      const { languageName, profile, trafficLight, vitals, answers, reasons } = req.body ?? {};
      const lang = String(languageName || 'English');
      const ai = getGeminiClient();

      const prompt = [
        `Target language: ${lang}`,
        `Person checked: ${profile}`,
        `Screening level: ${trafficLight}`,
        `Heart rate: ${vitals?.heartRateBpm ?? 'unavailable'} bpm, Breathing rate: ${vitals?.breathingRateRpm ?? 'unavailable'} breaths/min`,
        `Answers: ${JSON.stringify(answers ?? [])}`,
        `Signals noted: ${JSON.stringify(reasons ?? [])}`,
        'Generate 3 or 4 short, practical questions the patient or ASHA worker can ask a doctor at the clinic, written in simple words in the target language. Never diagnose or name diseases.',
      ].join('\n');

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: prompt,
          config: {
            systemInstruction: `You help rural patients and ASHA health workers prepare simple, respectful questions for a clinic doctor in ${lang}. Never diagnose or name diseases.`,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                questions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '3 to 4 short questions to ask the doctor',
                },
              },
              required: ['questions'],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate doctor questions';
      res.status(200).json({ fallback: true, note: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('App build not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NadiScan server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
