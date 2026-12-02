import type { RoiBox } from './rppg';

export interface FaceLandmarkerDetection {
  foreheadBox: RoiBox;
  leftCheekBox: RoiBox;
  rightCheekBox: RoiBox;
  centerPoint: { x: number; y: number };
  faceBounds: RoiBox;
}

interface NormalizedLandmark {
  x: number;
  y: number;
  z?: number;
}

interface MediaPipeFaceLandmarker {
  detectForVideo(video: HTMLVideoElement, timestampMs: number): {
    faceLandmarks?: NormalizedLandmark[][];
  };
  close?: () => void;
}

const MEDIAPIPE_ESM_URL =
  'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/vision_bundle.mjs';
const MEDIAPIPE_WASM_ROOT =
  'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm';
const FACE_LANDMARKER_MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

let cachedLandmarkerPromise: Promise<MediaPipeFaceLandmarker | null> | null = null;
let firstDetectFiltered = false;

function isMediaPipeInfoLog(args: unknown[]): boolean {
  const text = args
    .map((a) => (typeof a === 'string' ? a : ''))
    .join(' ')
    .trimStart();
  return (
    text.startsWith('INFO:') ||
    text.includes('Created TensorFlow Lite XNNPACK delegate')
  );
}

function patchConsoleErrorForMediaPipe(): () => void {
  const originalConsoleError = console.error;
  console.error = (...args: unknown[]) => {
    if (isMediaPipeInfoLog(args)) {
      console.info(...args);
      return;
    }
    originalConsoleError.apply(console, args);
  };
  return () => {
    console.error = originalConsoleError;
  };
}

export async function getMediaPipeFaceLandmarker(): Promise<MediaPipeFaceLandmarker | null> {
  if (cachedLandmarkerPromise) return cachedLandmarkerPromise;

  cachedLandmarkerPromise = (async () => {
    const restoreConsole = patchConsoleErrorForMediaPipe();
    try {
      const visionModule = (await import(/* @vite-ignore */ MEDIAPIPE_ESM_URL)) as {
        FilesetResolver: {
          forVisionTasks(wasmPath: string): Promise<unknown>;
        };
        FaceLandmarker: {
          createFromOptions(
            fileset: unknown,
            options: Record<string, unknown>
          ): Promise<MediaPipeFaceLandmarker>;
        };
      };

      const fileset = await visionModule.FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_ROOT);
      try {
        return await visionModule.FaceLandmarker.createFromOptions(fileset, {
          baseOptions: {
            modelAssetPath: FACE_LANDMARKER_MODEL_URL,
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numFaces: 1,
          minFaceDetectionConfidence: 0.45,
          minTrackingConfidence: 0.45,
        });
      } catch {
        return await visionModule.FaceLandmarker.createFromOptions(fileset, {
          baseOptions: {
            modelAssetPath: FACE_LANDMARKER_MODEL_URL,
            delegate: 'CPU',
          },
          runningMode: 'VIDEO',
          numFaces: 1,
          minFaceDetectionConfidence: 0.45,
          minTrackingConfidence: 0.45,
        });
      }
    } catch {
      return null;
    } finally {
      restoreConsole();
    }
  })();

  return cachedLandmarkerPromise;
}

function boxFromIndices(landmarks: NormalizedLandmark[], indices: number[]): RoiBox {
  let minX = 1;
  let minY = 1;
  let maxX = 0;
  let maxY = 0;

  for (const idx of indices) {
    const pt = landmarks[idx];
    if (!pt) continue;
    if (pt.x < minX) minX = pt.x;
    if (pt.y < minY) minY = pt.y;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.y > maxY) maxY = pt.y;
  }

  return {
    x: Math.max(0, Math.min(0.95, minX)),
    y: Math.max(0, Math.min(0.95, minY)),
    w: Math.max(0.03, Math.min(0.5, maxX - minX)),
    h: Math.max(0.03, Math.min(0.5, maxY - minY)),
  };
}

// MediaPipe canonical 468-landmark indices for forehead and cheeks
const FOREHEAD_INDICES = [10, 67, 109, 338, 297, 332, 284, 54, 103, 9];
const LEFT_CHEEK_INDICES = [116, 117, 118, 100, 126, 209, 203, 206, 214, 147, 123];
const RIGHT_CHEEK_INDICES = [345, 346, 347, 329, 355, 429, 423, 426, 434, 376, 352];

export function extractFaceRois(
  landmarker: MediaPipeFaceLandmarker,
  video: HTMLVideoElement,
  timestampMs: number
): FaceLandmarkerDetection | null {
  const restoreConsole = !firstDetectFiltered ? patchConsoleErrorForMediaPipe() : null;
  try {
    const result = landmarker.detectForVideo(video, timestampMs);
    firstDetectFiltered = true;
    const landmarks = result.faceLandmarks?.[0];
    if (!landmarks || landmarks.length < 400) {
      return null;
    }

    const foreheadBox = boxFromIndices(landmarks, FOREHEAD_INDICES);
    const leftCheekBox = boxFromIndices(landmarks, LEFT_CHEEK_INDICES);
    const rightCheekBox = boxFromIndices(landmarks, RIGHT_CHEEK_INDICES);

    const noseTip = landmarks[1] ?? { x: 0.5, y: 0.5 };
    const top = landmarks[10]?.y ?? 0.2;
    const bottom = landmarks[152]?.y ?? 0.8;
    const left = landmarks[234]?.x ?? 0.25;
    const right = landmarks[454]?.x ?? 0.75;

    return {
      foreheadBox,
      leftCheekBox,
      rightCheekBox,
      centerPoint: { x: noseTip.x, y: noseTip.y },
      faceBounds: {
        x: Math.max(0, left),
        y: Math.max(0, top),
        w: Math.max(0.1, right - left),
        h: Math.max(0.1, bottom - top),
      },
    };
  } catch {
    return null;
  } finally {
    restoreConsole?.();
  }
}

/**
 * Fallback central oval ROIs used if MediaPipe CDN is offline/unloaded.
 */
export function getFallbackOvalRois(): RoiBox[] {
  return [
    { x: 0.39, y: 0.24, w: 0.22, h: 0.1 }, // forehead
    { x: 0.31, y: 0.44, w: 0.12, h: 0.11 }, // left cheek
    { x: 0.57, y: 0.44, w: 0.12, h: 0.11 }, // right cheek
  ];
}
