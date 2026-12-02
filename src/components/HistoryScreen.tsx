import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  Plus,
  PlusCircle,
  ShieldAlert,
  Trash2,
  Users,
} from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import {
  computeBaselineStats,
  formatVillageQueueExport,
  getTodaysQueueRecords,
} from '../lib/triage';
import type {
  LanguageCode,
  LocalFamilyProfile,
  ScanRecord,
} from '../types/nadiscan';

interface HistoryScreenProps {
  lang: LanguageCode;
  history: ScanRecord[];
  localProfiles: LocalFamilyProfile[];
  activeLocalProfileId: string;
  ashaCampMode: boolean;
  onSelectLocalProfile: (id: string) => void;
  onAddLocalProfile: () => void;
  onSelectRecord: (record: ScanRecord) => void;
  onClearHistory: () => void;
  onStartNewCheck: () => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({
  lang,
  history,
  localProfiles,
  activeLocalProfileId,
  ashaCampMode,
  onSelectLocalProfile,
  onAddLocalProfile,
  onSelectRecord,
  onClearHistory,
  onStartNewCheck,
}) => {
  const t = TRANSLATIONS[lang];
  const [exportedText, setExportedText] = useState<string | null>(null);

  const profileRecords = history.filter(
    (s) => (s.localProfileId || 'profile_1') === activeLocalProfileId
  );

  const validScans = profileRecords.filter(
    (s) => s.vitals.heartRateBpm !== null && s.vitals.confidence >= 0.22
  );
  const latest = validScans[validScans.length - 1];
  const prior = validScans.slice(0, -1);
  const baseline = computeBaselineStats(
    prior.length >= 3 ? prior : validScans,
    latest
      ? {
          heartRateBpm: latest.vitals.heartRateBpm,
          breathingRateRpm: latest.vitals.breathingRateRpm,
        }
      : undefined
  );

  const todaysQueue = getTodaysQueueRecords(history);

  const handleExportAll = async () => {
    const text = formatVillageQueueExport(todaysQueue);
    setExportedText(text);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Clipboard may be unavailable in restricted contexts; inline preview & download still work
    }
  };

  // Build simple SVG line trend for up to last 10 valid HR readings for this profile
  const chartPoints = validScans.slice(-10);
  const chartW = 320;
  const chartH = 120;
  const padX = 24;
  const padY = 18;

  const hrValues = chartPoints.map((s) => s.vitals.heartRateBpm ?? 72);
  const minHr = hrValues.length ? Math.min(...hrValues, 55) - 5 : 50;
  const maxHr = hrValues.length ? Math.max(...hrValues, 100) + 5 : 110;
  const spanHr = Math.max(10, maxHr - minHr);

  const coords = chartPoints.map((s, idx) => {
    const x =
      chartPoints.length > 1
        ? padX + (idx / (chartPoints.length - 1)) * (chartW - padX * 2)
        : chartW / 2;
    const hr = s.vitals.heartRateBpm ?? 72;
    const y = chartH - padY - ((hr - minHr) / spanHr) * (chartH - padY * 2);
    return { x, y, hr, id: s.id };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(' ');

  const baselineY =
    baseline.baselineHrBpm !== null
      ? chartH -
        padY -
        ((baseline.baselineHrBpm - minHr) / spanHr) * (chartH - padY * 2)
      : null;

  const exportBlobHref = exportedText
    ? `data:text/plain;charset=utf-8,${encodeURIComponent(exportedText)}`
    : undefined;

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-5 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[28px] font-extrabold text-[#102A26]">
          {t.historyTitle}
        </h1>
        <button
          type="button"
          onClick={onStartNewCheck}
          className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl bg-[#0F6E6E] px-5 py-3 text-[19px] font-bold text-white shadow-sm hover:bg-[#0B5555]"
        >
          <PlusCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{t.historyStartCheckBtn}</span>
        </button>
      </div>

      {/* ASHA Camp Mode: Today's Village Queue */}
      {ashaCampMode && (
        <div
          data-testid="asha-village-queue"
          className="rounded-3xl border-2 border-[#0F6E6E] bg-[#EEF5F1] p-5 sm:p-6 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[22px] font-extrabold text-[#102A26]">
              {t.todaysQueueTitle} ({todaysQueue.length})
            </h2>
            <button
              type="button"
              onClick={handleExportAll}
              className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl bg-[#0F6E6E] px-5 py-3 text-[19px] font-bold text-white shadow-sm hover:bg-[#0B5555]"
            >
              <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.exportAllReportsBtn}</span>
            </button>
          </div>

          {todaysQueue.length === 0 ? (
            <p className="mt-3 text-[19px] text-[#3D5E58]">{t.todaysQueueEmpty}</p>
          ) : (
            <ul className="mt-4 flex flex-col gap-2.5">
              {todaysQueue
                .slice()
                .reverse()
                .map((item, idx) => {
                  const timeStr = new Date(item.createdAtIso).toLocaleTimeString(
                    lang === 'en' ? 'en-IN' : `${lang}-IN`,
                    { hour: '2-digit', minute: '2-digit' }
                  );
                  return (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#C6DDD4] bg-white px-4 py-3 text-[18px]"
                    >
                      <span className="font-bold text-[#102A26]">
                        #{todaysQueue.length - idx} · {t.profiles[item.profile].title}
                      </span>
                      <span className="text-[#466861] tabular-nums">
                        {timeStr} ·{' '}
                        {item.vitals.heartRateBpm !== null
                          ? `${item.vitals.heartRateBpm} ${t.scanMetrics.bpmUnit}`
                          : '—'}{' '}
                        · <strong>{t.resultLabels[item.trafficLight].badge}</strong>
                      </span>
                    </li>
                  );
                })}
            </ul>
          )}

          {exportedText && (
            <div className="mt-4 rounded-2xl border border-[#C6DDD4] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[17px] font-bold text-[#15803D]">
                <span className="inline-flex items-center gap-2">
                  <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  {t.exportedCopiedNote}
                </span>
                {exportBlobHref && (
                  <a
                    href={exportBlobHref}
                    download="nadiscan-village-report.txt"
                    className="text-[#0F6E6E] underline underline-offset-4"
                  >
                    Download .txt
                  </a>
                )}
              </div>
              <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap text-[14px] font-mono text-[#102A26]">
                {exportedText}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Local Family Profile Switcher */}
      <div className="rounded-3xl border border-[#D4E2DC] bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2 text-[19px] font-bold text-[#102A26]">
          <Users className="h-5 w-5 text-[#0F6E6E]" aria-hidden="true" />
          <span>{t.localProfilesHeading}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2.5">
          {localProfiles.map((prof) => {
            const isActive = prof.id === activeLocalProfileId;
            return (
              <button
                key={prof.id}
                type="button"
                onClick={() => onSelectLocalProfile(prof.id)}
                aria-pressed={isActive}
                className={`min-h-[52px] rounded-xl px-4 py-2 text-[18px] font-bold transition ${
                  isActive
                    ? 'bg-[#0F6E6E] text-white shadow-sm'
                    : 'border border-[#C6DDD4] bg-[#F7FAF8] text-[#102A26] hover:bg-[#EEF5F1]'
                }`}
              >
                {prof.name}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onAddLocalProfile}
            className="inline-flex min-h-[52px] items-center gap-1.5 rounded-xl border border-dashed border-[#0F6E6E] px-4 py-2 text-[18px] font-bold text-[#0F6E6E] hover:bg-[#EEF5F1]"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
            <span>{t.addProfileBtn}</span>
          </button>
        </div>
      </div>

      {profileRecords.length === 0 ? (
        <div className="rounded-3xl border border-[#D4E2DC] bg-white p-8 text-center shadow-sm">
          <h2 className="text-[24px] font-bold text-[#102A26]">
            {t.historyEmptyTitle}
          </h2>
          <p className="mt-2 text-[20px] text-[#3D5E58]">{t.historyEmptyBody}</p>
        </div>
      ) : (
        <>
          {/* Personal Baseline Card */}
          <div className="rounded-3xl border border-[#D4E2DC] bg-white p-6 shadow-sm">
            {validScans.length < 3 ? (
              <p className="text-[20px] font-semibold text-[#3D5E58]">
                {t.historyNeedMore} ({validScans.length} / 3)
              </p>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-[22px] font-extrabold text-[#102A26]">
                    {t.historyTrendTitle}
                  </h2>
                  <span className="text-[18px] font-bold text-[#0F6E6E] tabular-nums">
                    {t.historyBaselineReady} · {baseline.baselineHrBpm}{' '}
                    {t.scanMetrics.bpmUnit}
                  </span>
                </div>

                {baseline.isHrHigherThanUsual && (
                  <p className="rounded-2xl border border-[#E7C98B] bg-[#FFFBEB] px-4 py-3 text-[19px] font-bold text-[#78350F]">
                    {t.baselineAlerts.hrHigher}
                  </p>
                )}
                {baseline.isHrLowerThanUsual && (
                  <p className="rounded-2xl border border-[#E7C98B] bg-[#FFFBEB] px-4 py-3 text-[19px] font-bold text-[#78350F]">
                    {t.baselineAlerts.hrLower}
                  </p>
                )}

                {/* SVG Line Trend */}
                <div className="w-full overflow-hidden rounded-2xl bg-[#F7FAF8] p-3 border border-[#E1ECE6]">
                  <svg
                    viewBox={`0 0 ${chartW} ${chartH}`}
                    className="h-36 w-full"
                    role="img"
                    aria-label={t.historyTrendTitle}
                  >
                    {baselineY !== null && (
                      <line
                        x1={padX}
                        y1={baselineY}
                        x2={chartW - padX}
                        y2={baselineY}
                        stroke="#84A99E"
                        strokeDasharray="5 5"
                        strokeWidth="2"
                      />
                    )}
                    <path
                      d={linePath}
                      fill="none"
                      stroke="#0F6E6E"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {coords.map((c) => (
                      <g key={c.id}>
                        <circle cx={c.x} cy={c.y} r="5.5" fill="#0F6E6E" />
                        <text
                          x={c.x}
                          y={c.y - 10}
                          textAnchor="middle"
                          className="fill-[#102A26] text-[11px] font-bold tabular-nums"
                        >
                          {c.hr}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            )}
          </div>

          {/* Saved Checks List */}
          <div className="flex flex-col gap-3">
            <h2 className="text-[21px] font-bold text-[#102A26]">
              {t.historyPastChecks}
            </h2>
            {profileRecords
              .slice()
              .reverse()
              .map((item) => {
                const dateLabel = new Date(item.createdAtIso).toLocaleDateString(
                  lang === 'en' ? 'en-IN' : `${lang}-IN`,
                  { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
                );
                const statusIcon =
                  item.trafficLight === 'green' ? (
                    <CheckCircle2 className="h-7 w-7 text-[#15803D]" aria-hidden="true" />
                  ) : item.trafficLight === 'amber' ? (
                    <AlertTriangle className="h-7 w-7 text-[#D97706]" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="h-7 w-7 text-[#DC2626]" aria-hidden="true" />
                  );

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectRecord(item)}
                    className="flex min-h-[76px] w-full items-center justify-between gap-4 rounded-2xl border border-[#D4E2DC] bg-white px-5 py-4 text-left shadow-sm hover:border-[#0F6E6E] hover:bg-[#EEF5F1]"
                  >
                    <div className="flex items-center gap-3.5">
                      {statusIcon}
                      <div>
                        <div className="text-[20px] font-bold text-[#102A26]">
                          {t.resultLabels[item.trafficLight].badge}
                        </div>
                        <div className="text-[17px] text-[#466861] tabular-nums">
                          {dateLabel} · {t.profiles[item.profile].title}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-right">
                      <span className="text-[20px] font-extrabold text-[#0F6E6E] tabular-nums">
                        {item.vitals.heartRateBpm !== null
                          ? `${item.vitals.heartRateBpm} ${t.scanMetrics.bpmUnit}`
                          : '—'}
                      </span>
                      <FileText className="h-5 w-5 text-[#466861]" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex min-h-[48px] items-center gap-2 px-4 py-2 text-[17px] font-semibold text-[#B91C1C] underline underline-offset-4"
            >
              <Trash2 className="h-5 w-5" aria-hidden="true" />
              <span>{t.historyClearBtn}</span>
            </button>
          </div>
        </>
      )}
    </section>
  );
};
