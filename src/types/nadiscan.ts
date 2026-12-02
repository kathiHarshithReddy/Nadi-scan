export type LanguageCode = 'en' | 'hi' | 'kn' | 'ta' | 'te';

export type ProfileType = 'myself' | 'pregnant' | 'elder' | 'pcos';

export type TrafficLight = 'green' | 'amber' | 'red';

export type StressLevel = 'calm' | 'mild' | 'high';

export type ScreenStep =
  | 'language'
  | 'profile'
  | 'privacy'
  | 'scan'
  | 'questions'
  | 'result'
  | 'summary'
  | 'history';

export type GeneralQuestionId =
  | 'chest_breathlessness'
  | 'poor_sleep'
  | 'fever_weakness';

export type MaternalQuestionId =
  | 'heavy_bleeding'
  | 'severe_headache_vision'
  | 'face_hand_swelling'
  | 'reduced_fetal_movement';

export type PcosQuestionId =
  | 'pcos_irregular_periods'
  | 'pcos_pain_bleeding'
  | 'pcos_weight_acne_hair';

export type QuestionId = GeneralQuestionId | MaternalQuestionId | PcosQuestionId;

export type AnswerValue = 'yes' | 'no' | 'unclear';

export type SeverityLevel = 'none' | 'mild' | 'moderate' | 'severe';

export interface QuestionAnswer {
  questionId: QuestionId;
  answer: AnswerValue;
  severity?: SeverityLevel;
  rawTranscript?: string;
  briefSummary?: string;
}

export interface ScanVitals {
  heartRateBpm: number | null;
  breathingRateRpm: number | null;
  hrvRmssdMs: number | null;
  stressEstimate: StressLevel | null;
  confidence: number; // 0 to 1
  isDemo?: boolean;
}

export type ReasonCode =
  | 'maternal_danger_sign'
  | 'pcos_multiple_signs'
  | 'pcos_single_sign'
  | 'chest_or_breathing_symptom'
  | 'very_high_hr'
  | 'very_low_hr'
  | 'elevated_hr'
  | 'low_hr'
  | 'very_fast_breathing'
  | 'fast_breathing'
  | 'fever_or_weakness'
  | 'poor_sleep'
  | 'high_stress_estimate'
  | 'hr_higher_than_baseline'
  | 'hr_lower_than_baseline'
  | 'br_higher_than_baseline'
  | 'low_signal_confidence'
  | 'all_calm';

export interface BaselineComparison {
  hasEnoughHistory: boolean;
  priorValidScans: number;
  baselineHrBpm: number | null;
  baselineBrRpm: number | null;
  hrDeltaBpm: number | null;
  brDeltaRpm: number | null;
  isHrHigherThanUsual: boolean;
  isHrLowerThanUsual: boolean;
  isBrHigherThanUsual: boolean;
}

export interface LocalFamilyProfile {
  id: string;
  name: string;
}

export interface ScanRecord {
  id: string;
  createdAtIso: string;
  language: LanguageCode;
  profile: ProfileType;
  localProfileId?: string;
  campPatientNumber?: number;
  vitals: ScanVitals;
  answers: QuestionAnswer[];
  trafficLight: TrafficLight;
  reasons: ReasonCode[];
  explanation: string;
  oneLineReason: string;
  doctorQuestions?: string[];
  baselineComparison?: BaselineComparison;
}
