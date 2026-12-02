import type { LocalFamilyProfile, ScanRecord } from '../types/nadiscan';

const STORAGE_KEY = 'nadiscan_scan_history_v1';
const PROFILES_KEY = 'nadiscan_local_profiles_v1';
const ACTIVE_PROFILE_KEY = 'nadiscan_active_local_profile_v1';
const MAX_RECORDS = 60;

export const DEFAULT_LOCAL_PROFILES: LocalFamilyProfile[] = [
  { id: 'profile_1', name: 'Profile 1' },
  { id: 'profile_2', name: 'Profile 2' },
];

export function loadScanHistory(): ScanRecord[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((rec) => ({
      ...rec,
      localProfileId: rec.localProfileId || 'profile_1',
    }));
  } catch {
    return [];
  }
}

export function saveScanRecord(record: ScanRecord): ScanRecord[] {
  const existing = loadScanHistory();
  const normalized: ScanRecord = {
    ...record,
    localProfileId: record.localProfileId || 'profile_1',
  };
  const updated = [
    ...existing.filter((r) => r.id !== normalized.id),
    normalized,
  ].slice(-MAX_RECORDS);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }
  } catch {
    // Ignore storage quota errors gracefully
  }
  return updated;
}

export function clearScanHistory(): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore
  }
}

export function loadLocalProfiles(): LocalFamilyProfile[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return DEFAULT_LOCAL_PROFILES;
    }
    const raw = window.localStorage.getItem(PROFILES_KEY);
    if (!raw) return DEFAULT_LOCAL_PROFILES;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_LOCAL_PROFILES;
    }
    return parsed;
  } catch {
    return DEFAULT_LOCAL_PROFILES;
  }
}

export function saveLocalProfiles(profiles: LocalFamilyProfile[]): LocalFamilyProfile[] {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    }
  } catch {
    // Ignore
  }
  return profiles;
}

export function loadActiveLocalProfileId(): string {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 'profile_1';
    return window.localStorage.getItem(ACTIVE_PROFILE_KEY) || 'profile_1';
  } catch {
    return 'profile_1';
  }
}

export function saveActiveLocalProfileId(id: string): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(ACTIVE_PROFILE_KEY, id);
    }
  } catch {
    // Ignore
  }
}
