import type {
  LanguageCode,
  ProfileType,
  QuestionId,
  ReasonCode,
  StressLevel,
  TrafficLight,
} from '../types/nadiscan';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  choosePrompt: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    choosePrompt: 'Please choose your language.',
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    choosePrompt: 'कृपया अपनी भाषा चुनें।',
  },
  {
    code: 'kn',
    nativeName: 'ಕನ್ನಡ',
    englishName: 'Kannada',
    choosePrompt: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  },
  {
    code: 'ta',
    nativeName: 'தமிழ்',
    englishName: 'Tamil',
    choosePrompt: 'தயவுசெய்து உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்.',
  },
  {
    code: 'te',
    nativeName: 'తెలుగు',
    englishName: 'Telugu',
    choosePrompt: 'దయచేసి మీ భాషను ఎంచుకోండి.',
  },
];

export interface AppStrings {
  appName: string;
  tagline: string;
  back: string;
  listenAgain: string;
  demoModeOn: string;
  demoModeOff: string;
  quickHide: string;
  calculatorTitle: string;
  calculatorReturnHint: string;
  offlineNote: string;
  screeningDisclaimer: string;

  // Screen 1: Language + ASHA Camp Mode
  languageTitle: string;
  languageSpokenPrompt: string;
  ashaCampModeLabel: string;
  ashaCampModeSub: string;

  // Screen 2: Profile
  profileTitle: string;
  profileSubtitle: string;
  profileSpokenPrompt: string;
  profiles: Record<ProfileType, { title: string; subtitle: string }>;
  viewHistoryLink: string;
  activeFamilyProfileLabel: string;

  // Screen 3: Privacy
  privacyTitle: string;
  privacyStatement: string;
  privacySubnote: string;
  privacyAction: string;

  // Screen 4: Face Scan
  scanTitle: string;
  scanReadyPrompt: string;
  scanStartButton: string;
  scanSecondsLeft: string;
  scanCoaching: {
    holdStill: string;
    faceLight: string;
    brighterPlace: string;
    keepGoing: string;
    findingFace: string;
    demoRunning: string;
  };
  scanMetrics: {
    heartRate: string;
    breathing: string;
    bpmUnit: string;
    rpmUnit: string;
    stressEstimateLabel: string;
    stressValues: Record<StressLevel, string>;
    signalQuality: string;
    goodSignal: string;
    weakSignal: string;
  };
  cameraDeniedTitle: string;
  cameraDeniedBody: string;
  cameraDeniedSpoken: string;
  tryAgain: string;
  useDemoScan: string;
  poorSignalTitle: string;
  poorSignalBody: string;
  poorSignalTips: string[];
  continueAnyway: string;

  // Screen 5: Voice Questions
  questionStepLabel: string;
  yesButton: string;
  noButton: string;
  speakButton: string;
  listeningNow: string;
  checkingAnswer: string;
  micNotSupported: string;
  youSaidLabel: string;
  questions: Record<QuestionId, { text: string; spoken: string }>;

  // Screen 6: Result
  resultLabels: Record<TrafficLight, { badge: string; headline: string }>;
  emergencyCall108: string;
  emergencyNearestPhc: string;
  shareWhatsApp: string;
  sendSms: string;
  doctorSummaryBtn: string;
  newCheckBtn: string;
  vitalCards: {
    heartRate: string;
    breathingRate: string;
    stressEstimate: string;
    confidenceLow: string;
  };
  baselineAlerts: {
    hrHigher: string;
    hrLower: string;
    brHigher: string;
    usualHrIs: string;
  };
  fallbackResults: Record<
    TrafficLight,
    { explanation: string; oneLineReason: string }
  >;
  maternalUrgentFallback: { explanation: string; oneLineReason: string };
  pcosFallbacks: {
    calm: { explanation: string; oneLineReason: string };
    multipleSigns: { explanation: string; oneLineReason: string };
  };
  reasonTexts: Record<ReasonCode, string>;

  // Screen 7: Doctor Summary
  summaryTitle: string;
  summaryDateLabel: string;
  summaryPersonLabel: string;
  summaryVitalsHeading: string;
  summaryAnswersHeading: string;
  summaryResultHeading: string;
  summaryQuestionsHeading: string;
  summaryPrintBtn: string;
  summaryLoadingQuestions: string;
  fallbackDoctorQuestions: {
    general: string[];
    pregnant: string[];
    pcos: string[];
  };

  // Screen 8: History & Baseline + Local Profiles + ASHA Village Queue
  historyTitle: string;
  historyEmptyTitle: string;
  historyEmptyBody: string;
  historyNeedMore: string;
  historyBaselineReady: string;
  historyTrendTitle: string;
  historyPastChecks: string;
  historyClearBtn: string;
  historyStartCheckBtn: string;
  localProfilesHeading: string;
  addProfileBtn: string;
  profileDefaultPrefix: string;
  todaysQueueTitle: string;
  todaysQueueEmpty: string;
  exportAllReportsBtn: string;
  exportedCopiedNote: string;
}

export const TRANSLATIONS: Record<LanguageCode, AppStrings> = {
  en: {
    appName: 'NadiScan',
    tagline: 'Every phone is a health checkpoint',
    back: 'Back',
    listenAgain: 'Listen again',
    demoModeOn: 'Demo Mode: On',
    demoModeOff: 'Demo Mode',
    quickHide: 'Quick Hide',
    calculatorTitle: 'Calculator',
    calculatorReturnHint: 'Tap = twice or unlock to return',
    offlineNote: 'Offline mode — basic screening active',
    screeningDisclaimer: 'NadiScan is a screening aid, not a medical diagnosis.',

    languageTitle: 'Choose your language',
    languageSpokenPrompt:
      'Welcome to NadiScan. Please choose your language. कृपया अपनी भाषा चुनें।',
    ashaCampModeLabel: 'ASHA Worker Mode',
    ashaCampModeSub: 'Fast village camp checks & daily queue export',

    profileTitle: 'Who is checking today?',
    profileSubtitle: 'Tap one big card below',
    profileSpokenPrompt:
      'Who is checking today? Myself, a pregnant woman, an elder or family member, or a period and PCOS check.',
    profiles: {
      myself: {
        title: 'Myself',
        subtitle: '60-second check for me',
      },
      pregnant: {
        title: 'Pregnant woman',
        subtitle: 'Includes mother & baby safety questions',
      },
      elder: {
        title: 'Elder / Family member',
        subtitle: 'Gentle check for parents or family',
      },
      pcos: {
        title: 'Period / PCOS Check',
        subtitle: 'Cycle, pain & local food guidance',
      },
    },
    viewHistoryLink: 'My past checks & usual baseline',
    activeFamilyProfileLabel: 'Checking for',

    privacyTitle: 'Your privacy is safe',
    privacyStatement: 'Your face video never leaves your phone.',
    privacySubnote:
      'The camera only looks at gentle light changes on your skin inside your phone. No photos or videos are saved or sent anywhere.',
    privacyAction: 'Start 30-second face scan',

    scanTitle: '30-second face scan',
    scanReadyPrompt:
      'Please face the light, hold your phone steady, and stay still for 30 seconds.',
    scanStartButton: 'Start scan',
    scanSecondsLeft: 'seconds left',
    scanCoaching: {
      holdStill: 'Hold still',
      faceLight: 'Face the light',
      brighterPlace: 'Move to a brighter place',
      keepGoing: 'Great, keep going',
      findingFace: 'Keep your face inside the circle',
      demoRunning: 'Demo scan running smoothly',
    },
    scanMetrics: {
      heartRate: 'Heart rate',
      breathing: 'Breathing',
      bpmUnit: 'BPM',
      rpmUnit: 'breaths/min',
      stressEstimateLabel: 'Stress (ESTIMATE)',
      stressValues: {
        calm: 'Calm (estimate)',
        mild: 'Mild stress (estimate)',
        high: 'High stress (estimate)',
      },
      signalQuality: 'Signal',
      goodSignal: 'Good light',
      weakSignal: 'Low light',
    },
    cameraDeniedTitle: 'Camera permission needed',
    cameraDeniedBody:
      'Please allow the camera in your phone browser so NadiScan can see gentle pulse light on your face. Face a bright window or outdoor shade.',
    cameraDeniedSpoken:
      'Camera permission is turned off. Please allow camera access in your browser and face a bright window.',
    tryAgain: 'Try again',
    useDemoScan: 'Try Demo scan',
    poorSignalTitle: 'Could not read a clear pulse',
    poorSignalBody:
      'The lighting or movement made the signal weak. We will not guess a number.',
    poorSignalTips: [
      'Sit facing a bright window or daylight',
      'Rest your elbows on your knees or a table to hold steady',
      'Keep glasses or hair off your forehead',
    ],
    continueAnyway: 'Continue to voice questions',

    questionStepLabel: 'Question',
    yesButton: 'Yes',
    noButton: 'No',
    speakButton: 'Tap to speak answer',
    listeningNow: 'Listening… please speak now',
    checkingAnswer: 'Understanding your answer…',
    micNotSupported: 'Voice input is not supported on this browser. Please tap Yes or No.',
    youSaidLabel: 'You said:',
    questions: {
      chest_breathlessness: {
        text: 'Do you feel any chest discomfort or trouble breathing right now?',
        spoken: 'Do you feel any chest discomfort or trouble breathing right now? Tap Yes or No, or speak.',
      },
      poor_sleep: {
        text: 'Did you sleep badly or feel restless last night?',
        spoken: 'How was your sleep last night? Did you sleep badly? Tap Yes or No, or speak.',
      },
      fever_weakness: {
        text: 'Do you have any fever or strong weakness today?',
        spoken: 'Do you have any fever or strong weakness today? Tap Yes or No, or speak.',
      },
      heavy_bleeding: {
        text: 'Is there any heavy bleeding right now?',
        spoken: 'Important check. Is there any heavy bleeding right now? Tap Yes or No.',
      },
      severe_headache_vision: {
        text: 'Do you have a severe headache or blurry vision?',
        spoken: 'Do you have a severe headache or blurry vision? Tap Yes or No.',
      },
      face_hand_swelling: {
        text: 'Do you see sudden swelling on your face or hands?',
        spoken: 'Do you see sudden swelling on your face or hands? Tap Yes or No.',
      },
      reduced_fetal_movement: {
        text: 'Is the baby moving less than usual?',
        spoken: 'Is the baby moving less than usual? Tap Yes or No.',
      },
      pcos_irregular_periods: {
        text: 'Have your periods been irregular or skipped for over 2 months?',
        spoken: 'Have your periods been irregular or skipped for over two months? Tap Yes or No, or speak.',
      },
      pcos_pain_bleeding: {
        text: 'Do you have severe period pain or heavy bleeding?',
        spoken: 'Do you have severe period pain or heavy bleeding? Tap Yes or No, or speak.',
      },
      pcos_weight_acne_hair: {
        text: 'Have you noticed sudden weight gain, acne, or unwanted facial hair?',
        spoken: 'Have you noticed sudden weight gain, acne, or unwanted facial hair? Tap Yes or No, or speak.',
      },
    },

    resultLabels: {
      green: {
        badge: 'Looks fine',
        headline: 'Everything looks calm right now',
      },
      amber: {
        badge: 'See a health worker soon',
        headline: 'Please meet your ASHA worker or clinic soon',
      },
      red: {
        badge: 'Go to a doctor today',
        headline: 'Please visit a doctor or hospital today',
      },
    },
    emergencyCall108: 'Call 108 Free Ambulance',
    emergencyNearestPhc: 'Nearest Govt Health Centre',
    shareWhatsApp: 'Share on WhatsApp',
    sendSms: 'Send via SMS',
    doctorSummaryBtn: 'Doctor summary',
    newCheckBtn: 'Start a new check',
    vitalCards: {
      heartRate: 'Heart rate',
      breathingRate: 'Breathing rate',
      stressEstimate: 'Stress (ESTIMATE)',
      confidenceLow: 'Weak camera signal — number hidden',
    },
    baselineAlerts: {
      hrHigher: 'Your resting heart rate is higher than your usual.',
      hrLower: 'Your resting heart rate is lower than your usual.',
      brHigher: 'Your breathing is faster than your usual.',
      usualHrIs: 'Your usual resting heart rate is',
    },
    fallbackResults: {
      green: {
        explanation:
          'Your heart rate and breathing look calm, and you did not report warning signs. Drink clean water and rest well today.',
        oneLineReason: 'Your measured pulse, breathing, and answers all look steady.',
      },
      amber: {
        explanation:
          'One or more checks look a little unusual today. Please rest and meet your ASHA didi or nearby health clinic soon for a proper check.',
        oneLineReason: 'A measured rate or symptom needs a gentle check by your health worker.',
      },
      red: {
        explanation:
          'Your check shows a warning sign that needs medical attention. Please go to a doctor or nearby hospital today with a family member.',
        oneLineReason: 'An urgent vital sign or symptom was reported today.',
      },
    },
    maternalUrgentFallback: {
      explanation:
        'You reported a pregnancy warning sign. Please go to the hospital or meet a doctor immediately—do not wait.',
      oneLineReason: 'A pregnancy danger sign needs immediate hospital care.',
    },
    pcosFallbacks: {
      calm: {
        explanation:
          'Your vitals look steady. Keep eating warm, nourishing local foods like ragi, millets, leafy greens, and a little jaggery, and walk daily.',
        oneLineReason: 'Fewer than two cycle signs noted; simple daily food habits help.',
      },
      multipleSigns: {
        explanation:
          'You noted two or more period or body changes. Please meet your ASHA worker or nearest PHC soon, and eat local iron-rich foods like ragi, millets, leafy greens, and jaggery.',
        oneLineReason: 'Two or more cycle or body signs were noted; meet your ASHA or PHC.',
      },
    },
    reasonTexts: {
      maternal_danger_sign: 'Pregnancy warning sign reported',
      pcos_multiple_signs: 'Two or more menstrual / body signs noted',
      pcos_single_sign: 'One menstrual or cycle sign noted',
      chest_or_breathing_symptom: 'Chest discomfort or breathlessness reported',
      very_high_hr: 'Resting heart rate is very fast (above 120 BPM)',
      very_low_hr: 'Resting heart rate is very slow (below 45 BPM)',
      elevated_hr: 'Resting heart rate is a little fast (above 100 BPM)',
      low_hr: 'Resting heart rate is below 50 BPM',
      very_fast_breathing: 'Breathing is very fast (above 30 breaths/min)',
      fast_breathing: 'Breathing is fast (above 24 breaths/min)',
      fever_or_weakness: 'Fever or strong weakness reported today',
      poor_sleep: 'Poor sleep reported last night',
      high_stress_estimate: 'Estimated stress appears high',
      hr_higher_than_baseline: 'Resting heart rate is higher than your usual baseline',
      hr_lower_than_baseline: 'Resting heart rate is lower than your usual baseline',
      br_higher_than_baseline: 'Breathing is faster than your usual baseline',
      low_signal_confidence: 'Camera light signal was weak during scan',
      all_calm: 'Heart rate, breathing, and answers look calm',
    },

    summaryTitle: 'NadiScan Health Screening Summary',
    summaryDateLabel: 'Date & time',
    summaryPersonLabel: 'Person checked',
    summaryVitalsHeading: 'Measured Check (Camera rPPG)',
    summaryAnswersHeading: 'Answers Given',
    summaryResultHeading: 'Screening Result',
    summaryQuestionsHeading: 'Questions to ask your doctor',
    summaryPrintBtn: 'Print / Save PDF',
    summaryLoadingQuestions: 'Preparing helpful questions for your doctor…',
    fallbackDoctorQuestions: {
      general: [
        'Are my heart rate and breathing steady for my age?',
        'Should I get my blood pressure or blood count checked today?',
        'How much rest and water do you advise over the next few days?',
        'Which warning signs mean I should come back right away?',
      ],
      pregnant: [
        'Are both the mother and baby doing safely today?',
        'Do I need a blood pressure, urine, or hemoglobin check right now?',
        'Which warning signs mean I must return to the hospital immediately?',
        'When should my ASHA worker follow up with me next?',
      ],
      pcos: [
        'Could my irregular cycles or pain need a simple hemoglobin or thyroid check?',
        'What daily meals with ragi, millets, and greens work best for me?',
        'When should I track my next period date and follow up at the PHC?',
        'Which warning signs like heavy bleeding mean I should come back early?',
      ],
    },

    historyTitle: 'History & My Baseline',
    historyEmptyTitle: 'No past checks yet',
    historyEmptyBody: 'Complete a 60-second check to save your first result on this phone.',
    historyNeedMore: 'Complete 3 clear scans for this profile to see your personal usual baseline.',
    historyBaselineReady: 'Personal baseline active',
    historyTrendTitle: 'Resting Heart Rate Trend',
    historyPastChecks: 'Saved checks for this profile',
    historyClearBtn: 'Clear saved history',
    historyStartCheckBtn: 'Start a new check',
    localProfilesHeading: 'Family Profiles on This Phone',
    addProfileBtn: 'Add Profile',
    profileDefaultPrefix: 'Profile',
    todaysQueueTitle: "Today's Village Queue",
    todaysQueueEmpty: 'No village camp checks recorded today yet.',
    exportAllReportsBtn: 'Export All Reports',
    exportedCopiedNote: 'Consolidated report ready and copied.',
  },

  hi: {
    appName: 'NadiScan',
    tagline: 'हर फ़ोन एक स्वास्थ्य जाँच केंद्र',
    back: 'पीछे',
    listenAgain: 'फिर से सुनें',
    demoModeOn: 'डेमो मोड: चालू',
    demoModeOff: 'डेमो मोड',
    quickHide: 'तुरंत छुपाएँ',
    calculatorTitle: 'कैलकुलेटर',
    calculatorReturnHint: 'वापस जाने के लिए = दो बार दबाएँ या अनलॉक करें',
    offlineNote: 'ऑफ़लाइन मोड — बुनियादी जाँच चालू है',
    screeningDisclaimer: 'NadiScan केवल एक प्रारंभिक जाँच सहायता है, डॉक्टर का निदान नहीं।',

    languageTitle: 'अपनी भाषा चुनें',
    languageSpokenPrompt: 'नाडीस्कैन में आपका स्वागत है। कृपया अपनी भाषा चुनें।',
    ashaCampModeLabel: 'आशा कार्यकर्ता मोड',
    ashaCampModeSub: 'गाँव के शिविर में तेज़ जाँच और दैनिक सूची',

    profileTitle: 'आज किसकी जाँच हो रही है?',
    profileSubtitle: 'नीचे एक बड़ा कार्ड चुनें',
    profileSpokenPrompt:
      'आज किसकी जाँच हो रही है? स्वयं, गर्भवती महिला, बुज़ुर्ग या परिवार के सदस्य, या माहवारी और पीसीओएस जाँच।',
    profiles: {
      myself: {
        title: 'स्वयं (मेरे लिए)',
        subtitle: '60 सेकंड की मेरी जाँच',
      },
      pregnant: {
        title: 'गर्भवती महिला',
        subtitle: 'माँ और शिशु की सुरक्षा के सवाल शामिल',
      },
      elder: {
        title: 'बुज़ुर्ग / परिवार के सदस्य',
        subtitle: 'माता-पिता या परिवार के लिए सरल जाँच',
      },
      pcos: {
        title: 'माहवारी / पीसीओएस जाँच',
        subtitle: 'चक्र, दर्द और घरेलू आहार सलाह',
      },
    },
    viewHistoryLink: 'मेरी पुरानी जाँच और सामान्य स्तर',
    activeFamilyProfileLabel: 'प्रोफ़ाइल',

    privacyTitle: 'आपकी गोपनीयता सुरक्षित है',
    privacyStatement: 'आपके चेहरे का वीडियो कभी भी आपके फ़ोन से बाहर नहीं जाता।',
    privacySubnote:
      'कैमरा केवल फ़ोन के अंदर त्वचा पर रोशनी के हल्के बदलाव देखता है। कोई फ़ोटो या वीडियो कहीं नहीं भेजा जाता।',
    privacyAction: '30 सेकंड की चेहरा जाँच शुरू करें',

    scanTitle: '30 सेकंड की चेहरा जाँच',
    scanReadyPrompt: 'कृपया रोशनी की तरफ़ मुंह करें, फ़ोन स्थिर पकड़ें और 30 सेकंड शांत बैठें।',
    scanStartButton: 'जाँच शुरू करें',
    scanSecondsLeft: 'सेकंड बाकी',
    scanCoaching: {
      holdStill: 'बिल्कुल न हिलें',
      faceLight: 'रोशनी की ओर चेहरा करें',
      brighterPlace: 'अधिक उजाले वाली जगह पर जाएँ',
      keepGoing: 'बहुत बढ़िया, ऐसे ही बने रहें',
      findingFace: 'अपना चेहरा गोले के अंदर रखें',
      demoRunning: 'डेमो जाँच चल रही है',
    },
    scanMetrics: {
      heartRate: 'दिल की धड़कन',
      breathing: 'साँस की गति',
      bpmUnit: 'धड़कन/मिनट',
      rpmUnit: 'साँस/मिनट',
      stressEstimateLabel: 'तनाव (अनुमान)',
      stressValues: {
        calm: 'शांत (अनुमान)',
        mild: 'हल्का तनाव (अनुमान)',
        high: 'अधिक तनाव (अनुमान)',
      },
      signalQuality: 'सिग्नल',
      goodSignal: 'अच्छी रोशनी',
      weakSignal: 'कम रोशनी',
    },
    cameraDeniedTitle: 'कैमरे की अनुमति चाहिए',
    cameraDeniedBody:
      'कृपया ब्राउज़र में कैमरे की अनुमति दें ताकि NadiScan आपके चेहरे पर धड़कन की हल्की रोशनी देख सके। खिड़की के पास उजाले में बैठें।',
    cameraDeniedSpoken:
      'कैमरे की अनुमति बंद है। कृपया कैमरे की अनुमति दें और रोशनी की ओर बैठें।',
    tryAgain: 'फिर से कोशिश करें',
    useDemoScan: 'डेमो जाँच चलाएँ',
    poorSignalTitle: 'साफ़ धड़कन नहीं पढ़ी जा सकी',
    poorSignalBody: 'कम रोशनी या हिलने की वजह से सिग्नल कमज़ोर था। हम गलत नंबर नहीं दिखाएँगे।',
    poorSignalTips: [
      'खुली खिड़की या दिन के उजाले की ओर मुंह करके बैठें',
      'हाथ स्थिर रखने के लिए कोहनी घुटनों या मेज़ पर टिकाएँ',
      'माथे से बाल या चश्मा हटा लें',
    ],
    continueAnyway: 'आगे बोलने वाले सवालों पर जाएँ',

    questionStepLabel: 'सवाल',
    yesButton: 'हाँ',
    noButton: 'नहीं',
    speakButton: 'बोलकर जवाब दें',
    listeningNow: 'सुन रहे हैं… कृपया बोलें',
    checkingAnswer: 'आपका जवाब समझ रहे हैं…',
    micNotSupported: 'इस ब्राउज़र में माइक उपलब्ध नहीं है। कृपया हाँ या नहीं दबाएँ।',
    youSaidLabel: 'आपने कहा:',
    questions: {
      chest_breathlessness: {
        text: 'क्या अभी आपके सीने में तकलीफ़ या साँस लेने में दिक्कत है?',
        spoken: 'क्या अभी आपके सीने में तकलीफ़ या साँस लेने में दिक्कत है? हाँ या नहीं दबाएँ या बोलें।',
      },
      poor_sleep: {
        text: 'क्या कल रात आपकी नींद खराब रही या बेचैनी हुई?',
        spoken: 'कल रात आपकी नींद कैसी थी? क्या नींद खराब रही? हाँ या नहीं दबाएँ या बोलें।',
      },
      fever_weakness: {
        text: 'क्या आज आपको बुखार या बहुत कमज़ोरी लग रही है?',
        spoken: 'क्या आज आपको बुखार या बहुत कमज़ोरी लग रही है? हाँ या नहीं दबाएँ या बोलें।',
      },
      heavy_bleeding: {
        text: 'क्या अभी बहुत ज़्यादा खून बह रहा है?',
        spoken: 'ज़रूरी जाँच। क्या अभी बहुत ज़्यादा खून बह रहा है? हाँ या नहीं दबाएँ।',
      },
      severe_headache_vision: {
        text: 'क्या तेज़ सिरदर्द है या आँखों से धुंधला दिख रहा है?',
        spoken: 'क्या तेज़ सिरदर्द है या आँखों से धुंधला दिख रहा है? हाँ या नहीं दबाएँ।',
      },
      face_hand_swelling: {
        text: 'क्या चेहरे या हाथों पर अचानक सूजन दिख रही है?',
        spoken: 'क्या चेहरे या हाथों पर अचानक सूजन दिख रही है? हाँ या नहीं दबाएँ।',
      },
      reduced_fetal_movement: {
        text: 'क्या पेट में बच्चा पहले से कम हिल-डुल रहा है?',
        spoken: 'क्या पेट में बच्चा पहले से कम हिल-डुल रहा है? हाँ या नहीं दबाएँ।',
      },
      pcos_irregular_periods: {
        text: 'क्या आपकी माहवारी 2 महीने से अधिक समय से अनियमित रही है या रुकी है?',
        spoken: 'क्या आपकी माहवारी दो महीने से अधिक समय से अनियमित रही है या रुकी है? हाँ या नहीं दबाएँ।',
      },
      pcos_pain_bleeding: {
        text: 'क्या माहवारी के दौरान तेज़ दर्द या बहुत ज़्यादा खून आता है?',
        spoken: 'क्या माहवारी के दौरान तेज़ दर्द या बहुत ज़्यादा खून आता है? हाँ या नहीं दबाएँ।',
      },
      pcos_weight_acne_hair: {
        text: 'क्या अचानक वज़न बढ़ा है, मुँहासे हुए हैं, या चेहरे पर अनचाहे बाल बढ़े हैं?',
        spoken: 'क्या अचानक वज़न बढ़ा है, मुँहासे हुए हैं, या चेहरे पर अनचाहे बाल बढ़े हैं? हाँ या नहीं दबाएँ।',
      },
    },

    resultLabels: {
      green: {
        badge: 'सब ठीक लग रहा है',
        headline: 'अभी सब कुछ शांत और सामान्य लग रहा है',
      },
      amber: {
        badge: 'जल्द स्वास्थ्य कार्यकर्ता से मिलें',
        headline: 'कृपया जल्द अपनी आशा दीदी या नज़दीकी केंद्र से मिलें',
      },
      red: {
        badge: 'आज ही डॉक्टर के पास जाएँ',
        headline: 'कृपया आज ही डॉक्टर या अस्पताल ज़रूर जाएँ',
      },
    },
    emergencyCall108: '108 मुफ़्त एम्बुलेंस को कॉल करें',
    emergencyNearestPhc: 'नज़दीकी सरकारी स्वास्थ्य केंद्र',
    shareWhatsApp: 'WhatsApp पर भेजें',
    sendSms: 'SMS से भेजें',
    doctorSummaryBtn: 'डॉक्टर के लिए पर्चा',
    newCheckBtn: 'नई जाँच शुरू करें',
    vitalCards: {
      heartRate: 'दिल की धड़कन',
      breathingRate: 'साँस की गति',
      stressEstimate: 'तनाव (अनुमान)',
      confidenceLow: 'रोशनी कम थी — नंबर नहीं दिखाया गया',
    },
    baselineAlerts: {
      hrHigher: 'आपकी आराम की धड़कन आपके सामान्य से ज़्यादा है।',
      hrLower: 'आपकी आराम की धड़कन आपके सामान्य से कम है।',
      brHigher: 'आपकी साँस आपके सामान्य से तेज़ है।',
      usualHrIs: 'आपकी सामान्य धड़कन है',
    },
    fallbackResults: {
      green: {
        explanation:
          'आपकी धड़कन और साँस शांत लग रही है और कोई खतरे का लक्षण नहीं है। साफ़ पानी पिएँ और आराम करें।',
        oneLineReason: 'धड़कन, साँस और आपके जवाब सब सामान्य लग रहे हैं।',
      },
      amber: {
        explanation:
          'आज एक-दो बातें थोड़ी अलग लग रही हैं। कृपया आराम करें और जल्द अपनी आशा दीदी या नज़दीकी स्वास्थ्य केंद्र में जाँच कराएँ।',
        oneLineReason: 'धड़कन या लक्षण के कारण स्वास्थ्य कार्यकर्ता से मिलना ज़रूरी है।',
      },
      red: {
        explanation:
          'आपकी जाँच में एक गंभीर संकेत दिखा है। कृपया परिवार के किसी सदस्य के साथ आज ही डॉक्टर या अस्पताल जाएँ।',
        oneLineReason: 'आज एक ज़रूरी चेतावनी संकेत मिला है।',
      },
    },
    maternalUrgentFallback: {
      explanation:
        'गर्भावस्था का एक खतरे का संकेत बताया गया है। कृपया बिल्कुल देर न करें और तुरंत अस्पताल या डॉक्टर के पास जाएँ।',
      oneLineReason: 'गर्भावस्था में खतरे के संकेत पर तुरंत अस्पताल जाना ज़रूरी है।',
    },
    pcosFallbacks: {
      calm: {
        explanation:
          'आपकी जाँच शांत है। रोज़ रागी, बाजरा-ज्वार जैसे मोटे अनाज, हरी पत्तेदार सब्ज़ियाँ और थोड़ा गुड़ खाएँ तथा थोड़ा टहलें।',
        oneLineReason: 'दो से कम संकेत हैं; घर का पौष्टिक भोजन फ़ायदेमंद रहेगा।',
      },
      multipleSigns: {
        explanation:
          'दो या अधिक माहवारी या शारीरिक बदलाव दिखे हैं। कृपया जल्द अपनी आशा दीदी या नज़दीकी पीएचसी में मिलें और रागी, मोटे अनाज, हरी सब्ज़ियाँ व गुड़ खाएँ।',
        oneLineReason: 'दो या अधिक संकेत दिखे हैं; आशा दीदी या स्वास्थ्य केंद्र से मिलें।',
      },
    },
    reasonTexts: {
      maternal_danger_sign: 'गर्भावस्था का खतरे का संकेत',
      pcos_multiple_signs: 'माहवारी या शरीर से जुड़े 2+ संकेत',
      pcos_single_sign: 'माहवारी से जुड़ा 1 संकेत',
      chest_or_breathing_symptom: 'सीने में तकलीफ़ या साँस की दिक्कत',
      very_high_hr: 'धड़कन बहुत तेज़ है (120 से ऊपर)',
      very_low_hr: 'धड़कन बहुत धीमी है (45 से नीचे)',
      elevated_hr: 'धड़कन थोड़ी तेज़ है (100 से ऊपर)',
      low_hr: 'धड़कन 50 से कम है',
      very_fast_breathing: 'साँस बहुत तेज़ है (30 से ऊपर)',
      fast_breathing: 'साँस तेज़ है (24 से ऊपर)',
      fever_or_weakness: 'आज बुखार या कमज़ोरी',
      poor_sleep: 'कल रात नींद अच्छी नहीं आई',
      high_stress_estimate: 'तनाव अधिक होने का अनुमान',
      hr_higher_than_baseline: 'धड़कन आपके सामान्य स्तर से ज़्यादा है',
      hr_lower_than_baseline: 'धड़कन आपके सामान्य स्तर से कम है',
      br_higher_than_baseline: 'साँस आपके सामान्य स्तर से तेज़ है',
      low_signal_confidence: 'कैमरे की रोशनी कमज़ोर थी',
      all_calm: 'धड़कन, साँस और जवाब शांत हैं',
    },

    summaryTitle: 'NadiScan स्वास्थ्य जाँच रिपोर्ट',
    summaryDateLabel: 'तारीख़ और समय',
    summaryPersonLabel: 'किसकी जाँच हुई',
    summaryVitalsHeading: 'कैमरा द्वारा मापी गई जाँच',
    summaryAnswersHeading: 'दिए गए जवाब',
    summaryResultHeading: 'जाँच का नतीजा',
    summaryQuestionsHeading: 'डॉक्टर से पूछने योग्य सवाल',
    summaryPrintBtn: 'प्रिंट / PDF सहेजें',
    summaryLoadingQuestions: 'डॉक्टर से पूछने के लिए सरल सवाल तैयार हो रहे हैं…',
    fallbackDoctorQuestions: {
      general: [
        'क्या मेरी धड़कन और साँस मेरी उम्र के हिसाब से ठीक हैं?',
        'क्या आज मुझे ब्लड प्रेशर या खून की जाँच करानी चाहिए?',
        'अगले कुछ दिनों में मुझे कितना आराम और पानी लेना चाहिए?',
        'कौन से लक्षण दिखें तो मुझे तुरंत वापस आना चाहिए?',
      ],
      pregnant: [
        'क्या माँ और शिशु दोनों अभी सुरक्षित हैं?',
        'क्या अभी बीपी, पेशाब या हीमोग्लोबिन की जाँच ज़रूरी है?',
        'कौन से लक्षण दिखें तो मुझे तुरंत अस्पताल आना चाहिए?',
        'आशा दीदी को अगली बार कब जाँच करनी चाहिए?',
      ],
      pcos: [
        'क्या अनियमित माहवारी या दर्द के लिए खून (हीमोग्लोबिन) या थायरॉइड की जाँच ज़रूरी है?',
        'रागी, मोटे अनाज और हरी सब्ज़ियों के साथ मुझे रोज़ कैसा भोजन लेना चाहिए?',
        'अगली माहवारी की तारीख़ नोट करके मुझे पीएचसी कब आना चाहिए?',
        'बहुत ज़्यादा खून आने जैसे किन संकेतों पर मुझे तुरंत आना चाहिए?',
      ],
    },

    historyTitle: 'पिछली जाँच और मेरा सामान्य स्तर',
    historyEmptyTitle: 'अभी कोई पुरानी जाँच नहीं है',
    historyEmptyBody: 'पहली रिपोर्ट सहेजने के लिए 60 सेकंड की जाँच पूरी करें।',
    historyNeedMore: 'इस प्रोफ़ाइल का सामान्य स्तर देखने के लिए 3 साफ़ जाँच पूरी करें।',
    historyBaselineReady: 'व्यक्तिगत सामान्य स्तर तैयार है',
    historyTrendTitle: 'दिल की धड़कन का रुझान',
    historyPastChecks: 'इस प्रोफ़ाइल की सहेजी गई जाँचें',
    historyClearBtn: 'इतिहास मिटाएँ',
    historyStartCheckBtn: 'नई जाँच शुरू करें',
    localProfilesHeading: 'इस फ़ोन पर परिवार की प्रोफ़ाइल',
    addProfileBtn: 'नई प्रोफ़ाइल जोड़ें',
    profileDefaultPrefix: 'प्रोफ़ाइल',
    todaysQueueTitle: 'आज के गाँव की जाँच सूची',
    todaysQueueEmpty: 'आज अभी कोई शिविर जाँच दर्ज नहीं हुई है।',
    exportAllReportsBtn: 'सभी रिपोर्ट निकालें',
    exportedCopiedNote: 'पूरी सूची तैयार और कॉपी हो गई।',
  },

  kn: {
    appName: 'NadiScan',
    tagline: 'ಪ್ರತಿ ಫೋನ್ ಒಂದು ಆರೋಗ್ಯ ತಪಾಸಣಾ ಕೇಂದ್ರ',
    back: 'ಹಿಂದೆ',
    listenAgain: 'ಮತ್ತೆ ಕೇಳಿ',
    demoModeOn: 'ಡೆಮೋ ಮೋಡ್: ಆನ್',
    demoModeOff: 'ಡೆಮೋ ಮೋಡ್',
    quickHide: 'ತಕ್ಷಣ ಮರೆಮಾಡಿ',
    calculatorTitle: 'ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    calculatorReturnHint: 'ಹಿಂದಿರುಗಲು = ಎರಡು ಬಾರಿ ಒತ್ತಿ ಅಥವಾ ಅನ್‌ಲಾಕ್ ಮಾಡಿ',
    offlineNote: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ — ಮೂಲ ತಪಾಸಣೆ ಸಕ್ರಿಯವಾಗಿದೆ',
    screeningDisclaimer: 'NadiScan ಕೇವಲ ಪ್ರಾಥಮಿಕ ತಪಾಸಣೆ ಸಹಾಯವಾಗಿದೆ, ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',

    languageTitle: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    languageSpokenPrompt: 'ನಾಡಿಸ್ಕ್ಯಾನ್‌ಗೆ ಸ್ವಾಗತ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    ashaCampModeLabel: 'ಆಶಾ ಕಾರ್ಯಕರ್ತ ಮೋಡ್',
    ashaCampModeSub: 'ಗ್ರಾಮ ಶಿಬಿರದ ವೇಗದ ತಪಾಸಣೆ ಮತ್ತು ದೈನಂದಿನ ಪಟ್ಟಿ',

    profileTitle: 'ಇಂದು ಯಾರ ತಪಾಸಣೆ ನಡೆಯುತ್ತಿದೆ?',
    profileSubtitle: 'ಕೆಳಗಿನ ಒಂದು ದೊಡ್ಡ ಕಾರ್ಡ್ ಒತ್ತಿ',
    profileSpokenPrompt:
      'ಇಂದು ಯಾರ ತಪಾಸಣೆ? ನನ್ನದು, ಗರ್ಭಿಣಿ ಮಹಿಳೆ, ಹಿರಿಯರು ಮತ್ತು ಕುಟುಂಬದವರು, ಅಥವಾ ಮುಟ್ಟು ಮತ್ತು ಪಿಸಿಓಎಸ್ ತಪಾಸಣೆ.',
    profiles: {
      myself: {
        title: 'ನನ್ನದು',
        subtitle: '60 ಸೆಕೆಂಡುಗಳ ನನ್ನ ತಪಾಸಣೆ',
      },
      pregnant: {
        title: 'ಗರ್ಭಿಣಿ ಮಹಿಳೆ',
        subtitle: 'ತಾಯಿ ಮತ್ತು ಮಗುವಿನ ಸುರಕ್ಷತಾ ಪ್ರಶ್ನೆಗಳು ಸೇರಿವೆ',
      },
      elder: {
        title: 'ಹಿರಿಯರು / ಕುಟುಂಬದವರು',
        subtitle: 'ತಂದೆ-ತಾಯಿ ಅಥವಾ ಕುಟುಂಬಕ್ಕಾಗಿ ಸರಳ ತಪಾಸಣೆ',
      },
      pcos: {
        title: 'ಮುಟ್ಟು / ಪಿಸಿಓಎಸ್ ತಪಾಸಣೆ',
        subtitle: 'ಋತುಚಕ್ರ, ನೋವು ಮತ್ತು ಸ್ಥಳೀಯ ಆಹಾರ ಸಲಹೆ',
      },
    },
    viewHistoryLink: 'ನನ್ನ ಹಳೆಯ ತಪಾಸಣೆಗಳು ಮತ್ತು ಸಾಮಾನ್ಯ ಮಟ್ಟ',
    activeFamilyProfileLabel: 'ಪ್ರೊಫೈಲ್',

    privacyTitle: 'ನಿಮ್ಮ ಗೌಪ್ಯತೆ ಸುರಕ್ಷಿತವಾಗಿದೆ',
    privacyStatement: 'ನಿಮ್ಮ ಮುಖದ ವೀಡಿಯೊ ಎಂದಿಗೂ ನಿಮ್ಮ ಫೋನ್‌ನಿಂದ ಹೊರಗೆ ಹೋಗುವುದಿಲ್ಲ.',
    privacySubnote:
      'ಕ್ಯಾಮರಾ ಫೋನ್ ಒಳಗೆಯೇ ನಿಮ್ಮ ಚರ್ಮದ ಮೇಲಿನ ಬೆಳಕಿನ ಬದಲಾವಣೆಯನ್ನು ಮಾತ್ರ ನೋಡುತ್ತದೆ. ಯಾವುದೇ ಫೋಟೋ ಅಥವಾ ವೀಡಿಯೊ ಉಳಿಸುವುದಿಲ್ಲ.',
    privacyAction: '30 ಸೆಕೆಂಡುಗಳ ಮುಖ ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',

    scanTitle: '30 ಸೆಕೆಂಡುಗಳ ಮುಖ ತಪಾಸಣೆ',
    scanReadyPrompt: 'ದಯವಿಟ್ಟು ಬೆಳಕಿನ ಕಡೆಗೆ ಮುಖ ಮಾಡಿ, ಫೋನ್ ಸ್ಥಿರವಾಗಿ ಹಿಡಿದು 30 ಸೆಕೆಂಡ್ ಸುಮ್ಮನಿರಿ.',
    scanStartButton: 'ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',
    scanSecondsLeft: 'ಸೆಕೆಂಡುಗಳು ಬಾಕಿ',
    scanCoaching: {
      holdStill: 'ಅಲುಗಾಡದೆ ಇರಿ',
      faceLight: 'ಬೆಳಕಿನ ಕಡೆ ಮುಖ ಮಾಡಿ',
      brighterPlace: 'ಹೆಚ್ಚು ಬೆಳಕಿರುವ ಜಾಗಕ್ಕೆ ಹೋಗಿ',
      keepGoing: 'ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ, ಹೀಗೆಯೇ ಇರಿ',
      findingFace: 'ನಿಮ್ಮ ಮುಖವನ್ನು ವೃತ್ತದ ಒಳಗೆ ಇರಿಸಿ',
      demoRunning: 'ಡೆಮೋ ತಪಾಸಣೆ ನಡೆಯುತ್ತಿದೆ',
    },
    scanMetrics: {
      heartRate: 'ಹೃದಯ ಬಡಿತ',
      breathing: 'ಉಸಿರಾಟ',
      bpmUnit: 'BPM',
      rpmUnit: 'ಉಸಿರು/ನಿಮಿಷ',
      stressEstimateLabel: 'ಒತ್ತಡ (ಅಂದಾಜು)',
      stressValues: {
        calm: 'ಶಾಂತ (ಅಂದಾಜು)',
        mild: 'ಸ್ವಲ್ಪ ಒತ್ತಡ (ಅಂದಾಜು)',
        high: 'ಹೆಚ್ಚು ಒತ್ತಡ (ಅಂದಾಜು)',
      },
      signalQuality: 'ಸಿಗ್ನಲ್',
      goodSignal: 'ಉತ್ತಮ ಬೆಳಕು',
      weakSignal: 'ಕಡಿಮೆ ಬೆಳಕು',
    },
    cameraDeniedTitle: 'ಕ್ಯಾಮರಾ ಅನುಮತಿ ಬೇಕು',
    cameraDeniedBody:
      'ನಿಮ್ಮ ಮುಖದ ನಾಡಿ ಬೆಳಕನ್ನು ನೋಡಲು ದಯವಿಟ್ಟು ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕ್ಯಾಮರಾ ಅನುಮತಿ ನೀಡಿ. ಬೆಳಕಿರುವ ಕಿಟಕಿಯ ಮುಂದೆ ಕುಳಿತುಕೊಳ್ಳಿ.',
    cameraDeniedSpoken: 'ಕ್ಯಾಮರಾ ಅನುಮತಿ ಆಫ್ ಆಗಿದೆ. ದಯವಿಟ್ಟು ಕ್ಯಾಮರಾ ಅನುಮತಿ ನೀಡಿ.',
    tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    useDemoScan: 'ಡೆಮೋ ತಪಾಸಣೆ ಬಳಸಿ',
    poorSignalTitle: 'ಸ್ಪಷ್ಟ ನಾಡಿ ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    poorSignalBody: 'ಕಡಿಮೆ ಬೆಳಕು ಅಥವಾ ಚಲನೆಯಿಂದ ಸಿಗ್ನಲ್ ದುರ್ಬಲವಾಗಿತ್ತು. ನಾವು ತಪ್ಪು ಸಂಖ್ಯೆಯನ್ನು ತೋರಿಸುವುದಿಲ್ಲ.',
    poorSignalTips: [
      'ಬೆಳಕಿರುವ ಕಿಟಕಿ ಅಥವಾ ಹಗಲು ಬೆಳಕಿನ ಕಡೆಗೆ ಮುಖ ಮಾಡಿ',
      'ಕೈ ಸ್ಥಿರವಾಗಿರಲು ಮೊಣಕೈಗಳನ್ನು ಮೇಜು ಅಥವಾ ಮಂಡಿಯ ಮೇಲೆ ಇಡಿ',
      'ಹಣೆಯ ಮೇಲಿನ ಕೂದಲು ಅಥವಾ ಕನ್ನಡಕ ತೆಗೆಯಿರಿ',
    ],
    continueAnyway: 'ಧ್ವನಿ ಪ್ರಶ್ನೆಗಳಿಗೆ ಮುಂದುವರಿಯಿರಿ',

    questionStepLabel: 'ಪ್ರಶ್ನೆ',
    yesButton: 'ಹೌದು',
    noButton: 'ಇಲ್ಲ',
    speakButton: 'ಮಾತನಾಡಿ ಉತ್ತರಿಸಿ',
    listeningNow: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇವೆ… ದಯವಿಟ್ಟು ಮಾತನಾಡಿ',
    checkingAnswer: 'ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತಿದ್ದೇವೆ…',
    micNotSupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
    youSaidLabel: 'ನೀವು ಹೇಳಿದ್ದು:',
    questions: {
      chest_breathlessness: {
        text: 'ಈಗ ನಿಮಗೆ ಎದೆಯಲ್ಲಿ ನೋವು ಅಥವಾ ಉಸಿರಾಡಲು ತೊಂದರೆ ಇದೆಯೇ?',
        spoken: 'ಈಗ ನಿಮಗೆ ಎದೆಯಲ್ಲಿ ನೋವು ಅಥವಾ ಉಸಿರಾಡಲು ತೊಂದರೆ ಇದೆಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
      },
      poor_sleep: {
        text: 'ಕಳೆದ ರಾತ್ರಿ ನಿಮಗೆ ನಿದ್ರೆ ಸರಿಯಾಗಿ ಆಗಲಿಲ್ಲವೇ?',
        spoken: 'ಕಳೆದ ರಾತ್ರಿ ನಿದ್ರೆ ಹೇಗಿತ್ತು? ನಿದ್ರೆ ಸರಿಯಾಗಿ ಆಗಲಿಲ್ಲವೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
      },
      fever_weakness: {
        text: 'ಇಂದು ನಿಮಗೆ ಜ್ವರ ಅಥವಾ ತುಂಬಾ ಸುಸ್ತು ಅನಿಸುತ್ತಿದೆಯೇ?',
        spoken: 'ಇಂದು ನಿಮಗೆ ಜ್ವರ ಅಥವಾ ತುಂಬಾ ಸುಸ್ತು ಅನಿಸುತ್ತಿದೆಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
      },
      heavy_bleeding: {
        text: 'ಈಗ ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿದೆಯೇ?',
        spoken: 'ಮುಖ್ಯ ಪ್ರಶ್ನೆ. ಈಗ ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿದೆಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
      },
      severe_headache_vision: {
        text: 'ತೀವ್ರ ತಲೆನೋವು ಅಥವಾ ಕಣ್ಣು ಮಂಜಾಗುತ್ತಿದೆಯೇ?',
        spoken: 'ತೀವ್ರ ತಲೆನೋವು ಅಥವಾ ಕಣ್ಣು ಮಂಜಾಗುತ್ತಿದೆಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
      },
      face_hand_swelling: {
        text: 'ಮುಖ ಅಥವಾ ಕೈಗಳಲ್ಲಿ ದಿಢೀರ್ ಊತ ಕಾಣಿಸುತ್ತಿದೆಯೇ?',
        spoken: 'ಮುಖ ಅಥವಾ ಕೈಗಳಲ್ಲಿ ದಿಢೀರ್ ಊತ ಕಾಣಿಸುತ್ತಿದೆಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
      },
      reduced_fetal_movement: {
        text: 'ಮಗು ಹೊಟ್ಟೆಯಲ್ಲಿ ಎಂದಿಗಿಂತ ಕಡಿಮೆ ಅಲುಗಾಡುತ್ತಿದೆಯೇ?',
        spoken: 'ಮಗು ಹೊಟ್ಟೆಯಲ್ಲಿ ಎಂದಿಗಿಂತ ಕಡಿಮೆ ಅಲುಗಾಡುತ್ತಿದೆಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
      },
      pcos_irregular_periods: {
        text: 'ನಿಮ್ಮ ಮುಟ್ಟು 2 ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕಾಲ ಅನಿಯಮಿತವಾಗಿದೆಯೇ ಅಥವಾ ನಿಂತಿದೆಯೇ?',
        spoken: 'ನಿಮ್ಮ ಮುಟ್ಟು ಎರಡು ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕಾಲ ಅನಿಯಮಿತವಾಗಿದೆಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
      },
      pcos_pain_bleeding: {
        text: 'ಮುಟ್ಟಿನ ಸಮಯದಲ್ಲಿ ತೀವ್ರ ನೋವು ಅಥವಾ ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವವಾಗುತ್ತದೆಯೇ?',
        spoken: 'ಮುಟ್ಟಿನ ಸಮಯದಲ್ಲಿ ತೀವ್ರ ನೋವು ಅಥವಾ ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವವಾಗುತ್ತದೆಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
      },
      pcos_weight_acne_hair: {
        text: 'ದಿಢೀರ್ ತೂಕ ಹೆಚ್ಚಳ, ಮೊಡವೆ ಅಥವಾ ಮುಖದಲ್ಲಿ ಅನಗತ್ಯ ಕೂದಲು ಕಾಣಿಸಿವೆಯೇ?',
        spoken: 'ದಿಢೀರ್ ತೂಕ ಹೆಚ್ಚಳ, ಮೊಡವೆ ಅಥವಾ ಮುಖದಲ್ಲಿ ಕೂದಲು ಕಾಣಿಸಿವೆಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
      },
    },

    resultLabels: {
      green: {
        badge: 'ಎಲ್ಲವೂ ಚೆನ್ನಾಗಿದೆ',
        headline: 'ಈಗ ಎಲ್ಲವೂ ಶಾಂತವಾಗಿ ಕಾಣುತ್ತಿದೆ',
      },
      amber: {
        badge: 'ಶೀಘ್ರದಲ್ಲೇ ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರನ್ನು ಭೇಟಿ ಮಾಡಿ',
        headline: 'ದಯವಿಟ್ಟು ಶೀಘ್ರದಲ್ಲೇ ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಅಥವಾ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ',
      },
      red: {
        badge: 'ಇಂದೇ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ',
        headline: 'ದಯವಿಟ್ಟು ಇಂದೇ ವೈದ್ಯರು ಅಥವಾ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ',
      },
    },
    emergencyCall108: '108 ಉಚಿತ ಆಂಬ್ಯುಲೆನ್ಸ್‌ಗೆ ಕರೆ ಮಾಡಿ',
    emergencyNearestPhc: 'ಹತ್ತಿರದ ಸರ್ಕಾರಿ ಆರೋಗ್ಯ ಕೇಂದ್ರ',
    shareWhatsApp: 'WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
    sendSms: 'SMS ಮೂಲಕ ಕಳುಹಿಸಿ',
    doctorSummaryBtn: 'ವೈದ್ಯರ ವರದಿ',
    newCheckBtn: 'ಹೊಸ ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',
    vitalCards: {
      heartRate: 'ಹೃದಯ ಬಡಿತ',
      breathingRate: 'ಉಸಿರಾಟದ ವೇಗ',
      stressEstimate: 'ಒತ್ತಡ (ಅಂದಾಜು)',
      confidenceLow: 'ಬೆಳಕು ಕಡಿಮೆ — ಸಂಖ್ಯೆ ತೋರಿಸಿಲ್ಲ',
    },
    baselineAlerts: {
      hrHigher: 'ನಿಮ್ಮ ಹೃದಯ ಬಡಿತ ನಿಮ್ಮ ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿದೆ.',
      hrLower: 'ನಿಮ್ಮ ಹೃದಯ ಬಡಿತ ನಿಮ್ಮ ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಕಡಿಮೆಯಾಗಿದೆ.',
      brHigher: 'ನಿಮ್ಮ ಉಸಿರಾಟ ನಿಮ್ಮ ಸಾಮಾನ್ಯಕ್ಕಿಂತ ವೇಗವಾಗಿದೆ.',
      usualHrIs: 'ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಹೃದಯ ಬಡಿತ',
    },
    fallbackResults: {
      green: {
        explanation:
          'ನಿಮ್ಮ ಹೃದಯ ಬಡಿತ ಮತ್ತು ಉಸಿರಾಟ ಶಾಂತವಾಗಿದೆ. ಯಾವುದೇ ಅಪಾಯದ ಲಕ್ಷಣಗಳಿಲ್ಲ. ಶುದ್ಧ ನೀರು ಕುಡಿದು ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.',
        oneLineReason: 'ನಿಮ್ಮ ನಾಡಿ, ಉಸಿರಾಟ ಮತ್ತು ಉತ್ತರಗಳು ಸಾಮಾನ್ಯವಾಗಿವೆ.',
      },
      amber: {
        explanation:
          'ಇಂದು ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಅಂಶಗಳು ಸ್ವಲ್ಪ ಬದಲಾಗಿವೆ. ದಯವಿಟ್ಟು ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ ಮತ್ತು ಶೀಘ್ರದಲ್ಲೇ ಆಶಾ ದೀದಿ ಅಥವಾ ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ ತೋರಿಸಿ.',
        oneLineReason: 'ನಾಡಿ ಅಥವಾ ಲಕ್ಷಣದ ಕಾರಣ ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರ ತಪಾಸಣೆ ಅಗತ್ಯವಿದೆ.',
      },
      red: {
        explanation:
          'ನಿಮ್ಮ ತಪಾಸಣೆಯಲ್ಲಿ ಗಮನಿಸಬೇಕಾದ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆ ಕಂಡುಬಂದಿದೆ. ದಯವಿಟ್ಟು ಕುಟುಂಬದವರೊಂದಿಗೆ ಇಂದೇ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ.',
        oneLineReason: 'ತುರ್ತು ಗಮನ ಬೇಕಾದ ಲಕ್ಷಣ ಅಥವಾ ಬಡಿತ ಕಂಡುಬಂದಿದೆ.',
      },
    },
    maternalUrgentFallback: {
      explanation:
        'ಗರ್ಭಾವಸ್ಥೆಯ ಅಪಾಯದ ಲಕ್ಷಣ ವರದಿಯಾಗಿದೆ. ದಯವಿಟ್ಟು ಕಾಯದೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಅಥವಾ ವೈದ್ಯರ ಬಳಿ ಹೋಗಿ.',
      oneLineReason: 'ಗರ್ಭಾವಸ್ಥೆಯ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆ ಆರೈಕೆ ಅಗತ್ಯವಿದೆ.',
    },
    pcosFallbacks: {
      calm: {
        explanation:
          'ನಿಮ್ಮ ತಪಾಸಣೆ ಶಾಂತವಾಗಿದೆ. ಪ್ರತಿದಿನ ರಾಗಿ, ಸಿರಿಧಾನ್ಯಗಳು, ಹಸಿರು ಸೊಪ್ಪು ಮತ್ತು ಸ್ವಲ್ಪ ಬೆಲ್ಲ ಸೇವಿಸಿ ಹಾಗೂ ನಡೆಯಿರಿ.',
        oneLineReason: 'ಎರಡಕ್ಕಿಂತ ಕಡಿಮೆ ಚಿಹ್ನೆಗಳಿವೆ; ಸ್ಥಳೀಯ ಪೌಷ್ಟಿಕ ಆಹಾರ ಸಹಕಾರಿ.',
      },
      multipleSigns: {
        explanation:
          'ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಮುಟ್ಟು ಅಥವಾ ದೇಹದ ಬದಲಾವಣೆಗಳು ಕಂಡುಬಂದಿವೆ. ಶೀಘ್ರದಲ್ಲೇ ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಅಥವಾ ಪಿಎಚ್‌ಸಿಗೆ ಭೇಟಿ ನೀಡಿ ಮತ್ತು ರಾಗಿ, ಸಿರಿಧಾನ್ಯ, ಹಸಿರು ಸೊಪ್ಪು, ಬೆಲ್ಲ ಸೇವಿಸಿ.',
        oneLineReason: 'ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಲಕ್ಷಣಗಳಿವೆ; ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಅಥವಾ ಪಿಎಚ್‌ಸಿಯನ್ನು ಭೇಟಿ ಮಾಡಿ.',
      },
    },
    reasonTexts: {
      maternal_danger_sign: 'ಗರ್ಭಾವಸ್ಥೆಯ ಅಪಾಯದ ಚಿಹ್ನೆ',
      pcos_multiple_signs: 'ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಮುಟ್ಟು/ದೇಹದ ಲಕ್ಷಣಗಳು',
      pcos_single_sign: 'ಒಂದು ಮುಟ್ಟಿನ ಲಕ್ಷಣ',
      chest_or_breathing_symptom: 'ಎದೆ ನೋವು ಅಥವಾ ಉಸಿರಾಟದ ತೊಂದರೆ',
      very_high_hr: 'ಹೃದಯ ಬಡಿತ ತುಂಬಾ ವೇಗವಾಗಿದೆ (>120)',
      very_low_hr: 'ಹೃದಯ ಬಡಿತ ತುಂಬಾ ನಿಧಾನವಾಗಿದೆ (<45)',
      elevated_hr: 'ಹೃದಯ ಬಡಿತ ಸ್ವಲ್ಪ ವೇಗವಾಗಿದೆ (>100)',
      low_hr: 'ಹೃದಯ ಬಡಿತ 50ಕ್ಕಿಂತ ಕಡಿಮೆ',
      very_fast_breathing: 'ಉಸಿರಾಟ ತುಂಬಾ ವೇಗವಾಗಿದೆ (>30)',
      fast_breathing: 'ಉಸಿರಾಟ ವೇಗವಾಗಿದೆ (>24)',
      fever_or_weakness: 'ಇಂದು ಜ್ವರ ಅಥವಾ ಸುಸ್ತು',
      poor_sleep: 'ಕಳೆದ ರಾತ್ರಿ ಸರಿಯಾದ ನಿದ್ರೆ ಇಲ್ಲ',
      high_stress_estimate: 'ಒತ್ತಡ ಹೆಚ್ಚಿರುವ ಅಂದಾಜು',
      hr_higher_than_baseline: 'ಹೃದಯ ಬಡಿತ ನಿಮ್ಮ ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚಿದೆ',
      hr_lower_than_baseline: 'ಹೃದಯ ಬಡಿತ ನಿಮ್ಮ ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಕಡಿಮೆಯಿದೆ',
      br_higher_than_baseline: 'ಉಸಿರಾಟ ನಿಮ್ಮ ಸಾಮಾನ್ಯಕ್ಕಿಂತ ವೇಗವಾಗಿದೆ',
      low_signal_confidence: 'ಕ್ಯಾಮರಾ ಬೆಳಕು ದುರ್ಬಲವಾಗಿತ್ತು',
      all_calm: 'ಬಡಿತ, ಉಸಿರಾಟ ಮತ್ತು ಉತ್ತರಗಳು ಶಾಂತವಾಗಿವೆ',
    },

    summaryTitle: 'NadiScan ಆರೋಗ್ಯ ತಪಾಸಣಾ ವರದಿ',
    summaryDateLabel: 'ದಿನಾಂಕ ಮತ್ತು ಸಮಯ',
    summaryPersonLabel: 'ತಪಾಸಣೆಗೊಳಗಾದವರು',
    summaryVitalsHeading: 'ಕ್ಯಾಮರಾ ತಪಾಸಣೆ ವಿವರ',
    summaryAnswersHeading: 'ನೀಡಿದ ಉತ್ತರಗಳು',
    summaryResultHeading: 'ತಪಾಸಣಾ ಫಲಿತಾಂಶ',
    summaryQuestionsHeading: 'ವೈದ್ಯರನ್ನು ಕೇಳಬೇಕಾದ ಪ್ರಶ್ನೆಗಳು',
    summaryPrintBtn: 'ಪ್ರಿಂಟ್ / PDF ಉಳಿಸಿ',
    summaryLoadingQuestions: 'ವೈದ್ಯರಿಗಾಗಿ ಸರಳ ಪ್ರಶ್ನೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ…',
    fallbackDoctorQuestions: {
      general: [
        'ನನ್ನ ವಯಸ್ಸಿಗೆ ನನ್ನ ಹೃದಯ ಬಡಿತ ಮತ್ತು ಉಸಿರಾಟ ಸರಿಯಾಗಿದೆಯೇ?',
        'ಇಂದು ನನಗೆ ರಕ್ತದೊತ್ತಡ (BP) ಅಥವಾ ರಕ್ತ ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆಯೇ?',
        'ಮುಂದಿನ ದಿನಗಳಲ್ಲಿ ನಾನು ಎಷ್ಟು ವಿಶ್ರಾಂತಿ ಮತ್ತು ನೀರು ತೆಗೆದುಕೊಳ್ಳಬೇಕು?',
        'ಯಾವ ಲಕ್ಷಣಗಳು ಕಂಡರೆ ನಾನು ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಬರಬೇಕು?',
      ],
      pregnant: [
        'ತಾಯಿ ಮತ್ತು ಮಗು ಇಬ್ಬರೂ ಇಂದು ಸುರಕ್ಷಿತವಾಗಿದ್ದಾರೆಯೇ?',
        'ಈಗಲೇ ಬಿಪಿ, ಮೂತ್ರ ಅಥವಾ ಹಿಮೋಗ್ಲೋಬಿನ್ ಪರೀಕ್ಷೆ ಬೇಕೇ?',
        'ಯಾವ ಲಕ್ಷಣಗಳು ಕಂಡರೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಬರಬೇಕು?',
        'ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಮುಂದೆ ಯಾವಾಗ ಭೇಟಿ ನೀಡಬೇಕು?',
      ],
      pcos: [
        'ಅನಿಯಮಿತ ಮುಟ್ಟು ಅಥವಾ ನೋವಿಗೆ ಹಿಮೋಗ್ಲೋಬಿನ್ ಅಥವಾ ಥೈರಾಯ್ಡ್ ಪರೀಕ್ಷೆ ಬೇಕೇ?',
        'ರಾಗಿ, ಸಿರಿಧಾನ್ಯ ಮತ್ತು ಹಸಿರು ಸೊಪ್ಪಿನೊಂದಿಗೆ ಪ್ರತಿದಿನ ಹೇಗೆ ಊಟ ಮಾಡಬೇಕು?',
        'ಮುಂದಿನ ಬಾರಿ ಪಿಎಚ್‌ಸಿಗೆ ಯಾವಾಗ ಭೇಟಿ ನೀಡಬೇಕು?',
        'ಯಾವ ಲಕ್ಷಣಗಳು ಕಂಡರೆ ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಬೇಕು?',
      ],
    },

    historyTitle: 'ಹಳೆಯ ತಪಾಸಣೆ ಮತ್ತು ಸಾಮಾನ್ಯ ಮಟ್ಟ',
    historyEmptyTitle: 'ಇನ್ನೂ ಯಾವುದೇ ತಪಾಸಣೆಗಳಿಲ್ಲ',
    historyEmptyBody: 'ನಿಮ್ಮ ಮೊದಲ ಫಲಿತಾಂಶವನ್ನು ಉಳಿಸಲು 60 ಸೆಕೆಂಡುಗಳ ತಪಾಸಣೆ ಪೂರ್ಣಗೊಳಿಸಿ.',
    historyNeedMore: 'ಈ ಪ್ರೊಫೈಲ್‌ನ ಸಾಮಾನ್ಯ ಮಟ್ಟವನ್ನು ನೋಡಲು 3 ಸ್ಪಷ್ಟ ತಪಾಸಣೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
    historyBaselineReady: 'ವೈಯಕ್ತಿಕ ಸಾಮಾನ್ಯ ಮಟ್ಟ ಸಕ್ರಿಯವಾಗಿದೆ',
    historyTrendTitle: 'ಹೃದಯ ಬಡಿತದ ಟ್ರೆಂಡ್',
    historyPastChecks: 'ಈ ಪ್ರೊಫೈಲ್‌ಗೆ ಉಳಿಸಿದ ತಪಾಸಣೆಗಳು',
    historyClearBtn: 'ಇತಿಹಾಸ ಅಳಿಸಿ',
    historyStartCheckBtn: 'ಹೊಸ ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',
    localProfilesHeading: 'ಈ ಫೋನ್‌ನಲ್ಲಿರುವ ಕುಟುಂಬದ ಪ್ರೊಫೈಲ್‌ಗಳು',
    addProfileBtn: 'ಪ್ರೊಫೈಲ್ ಸೇರಿಸಿ',
    profileDefaultPrefix: 'ಪ್ರೊಫೈಲ್',
    todaysQueueTitle: 'ಇಂದಿನ ಗ್ರಾಮ ಶಿಬಿರದ ಸರದಿ',
    todaysQueueEmpty: 'ಇಂದು ಇನ್ನೂ ಯಾವುದೇ ಶಿಬಿರ ತಪಾಸಣೆ ದಾಖಲಾಗಿಲ್ಲ.',
    exportAllReportsBtn: 'ಎಲ್ಲಾ ವರದಿಗಳನ್ನು ರಫ್ತು ಮಾಡಿ',
    exportedCopiedNote: 'ಸಮಗ್ರ ವರದಿ ಸಿದ್ಧವಾಗಿದೆ ಮತ್ತು ನಕಲಿಸಲಾಗಿದೆ.',
  },

  ta: {
    appName: 'NadiScan',
    tagline: 'ஒவ்வொரு தொலைபேசியும் ஒரு நலச் சோதனை மையம்',
    back: 'பின்',
    listenAgain: 'மீண்டும் கேட்க',
    demoModeOn: 'டெமோ முறை: இயக்கத்தில்',
    demoModeOff: 'டெமோ முறை',
    quickHide: 'விரைவாக மறை',
    calculatorTitle: 'கால்குலேட்டர்',
    calculatorReturnHint: 'திரும்ப = இருமுறை தட்டவும் அல்லது திறக்கவும்',
    offlineNote: 'இணையம் இல்லை — அடிப்படை சோதனை இயங்குகிறது',
    screeningDisclaimer: 'NadiScan ஒரு ஆரம்ப சோதனை உதவி மட்டுமே, மருத்துவ நோயறிதல் அல்ல.',

    languageTitle: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    languageSpokenPrompt: 'நாடிஸ்கேனுக்கு வரவேற்கிறோம். தயவுசெய்து உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்.',
    ashaCampModeLabel: 'ஆஷா பணியாளர் முறை',
    ashaCampModeSub: 'கிராம முகாம் விரைவு சோதனை மற்றும் தினசரி பட்டியல்',

    profileTitle: 'இன்று யாருக்குச் சோதனை?',
    profileSubtitle: 'கீழே உள்ள ஒரு பெரிய அட்டையைத் தொடவும்',
    profileSpokenPrompt:
      'இன்று யாருக்குச் சோதனை? எனக்கு, கர்ப்பிணிப் பெண், முதியவர் மற்றும் குடும்பத்தினர், அல்லது மாதவிடாய் மற்றும் பிசிஓஎஸ் சோதனை.',
    profiles: {
      myself: {
        title: 'எனக்கு',
        subtitle: '60 வினாடி என் நலச் சோதனை',
      },
      pregnant: {
        title: 'கர்ப்பிணிப் பெண்',
        subtitle: 'தாய் மற்றும் சேய் பாதுகாப்பு கேள்விகள் அடங்கும்',
      },
      elder: {
        title: 'முதியவர் / குடும்பத்தினர்',
        subtitle: 'பெற்றோர் அல்லது குடும்பத்திற்கான எளிய சோதனை',
      },
      pcos: {
        title: 'மாதவிடாய் / பிசிஓஎஸ் சோதனை',
        subtitle: 'சுழற்சி, வலி மற்றும் உள்ளூர் உணவு ஆலோசனை',
      },
    },
    viewHistoryLink: 'என் பழைய சோதனைகள் மற்றும் வழக்கமான அளவு',
    activeFamilyProfileLabel: 'சுயவிவரம்',

    privacyTitle: 'உங்கள் தனியுரிமை பாதுகாப்பானது',
    privacyStatement: 'உங்கள் முக வீடியோ எப்போதும் உங்கள் தொலைபேசியை விட்டு வெளியேறாது.',
    privacySubnote:
      'கேமரா உங்கள் தொலைபேசியில் தோலின் ஒளி மாற்றங்களை மட்டுமே பார்க்கிறது. எந்தப் புகைப்படமும் வீடியோவும் சேமிக்கப்படாது.',
    privacyAction: '30 வினாடி முகச் சோதனையைத் தொடங்கு',

    scanTitle: '30 வினாடி முகச் சோதனை',
    scanReadyPrompt: 'வெளிச்சத்தை நோக்கி முகத்தை வைத்து, 30 வினாடிகள் அசையாமல் இருக்கவும்.',
    scanStartButton: 'சோதனையைத் தொடங்கு',
    scanSecondsLeft: 'வினாடிகள் மீதம்',
    scanCoaching: {
      holdStill: 'அசையாமல் இருங்கள்',
      faceLight: 'வெளிச்சத்தை நோக்கி முகம் திரும்புங்கள்',
      brighterPlace: 'அதிக வெளிச்சமான இடத்திற்குச் செல்லுங்கள்',
      keepGoing: 'நன்று, அப்படியே இருங்கள்',
      findingFace: 'உங்கள் முகத்தை வட்டத்திற்குள் வையுங்கள்',
      demoRunning: 'டெமோ சோதனை நடைபெறுகிறது',
    },
    scanMetrics: {
      heartRate: 'இதயத் துடிப்பு',
      breathing: 'மூச்சு வேகம்',
      bpmUnit: 'BPM',
      rpmUnit: 'மூச்சு/நிமிடம்',
      stressEstimateLabel: 'மன அழுத்தம் (மதிப்பீடு)',
      stressValues: {
        calm: 'அமைதி (மதிப்பீடு)',
        mild: 'லேசான அழுத்தம் (மதிப்பீடு)',
        high: 'அதிக அழுத்தம் (மதிப்பீடு)',
      },
      signalQuality: 'சிக்னல்',
      goodSignal: 'நல்ல வெளிச்சம்',
      weakSignal: 'குறைந்த வெளிச்சம்',
    },
    cameraDeniedTitle: 'கேமரா அனுமதி தேவை',
    cameraDeniedBody:
      'உங்கள் முகத்தில் நாடித் துடிப்பை அறிய உலாவியில் கேமரா அனுமதியை வழங்கவும். வெளிச்சமான ஜன்னல் அருகே அமரவும்.',
    cameraDeniedSpoken: 'கேமரா அனுமதி நிறுத்தப்பட்டுள்ளது. தயவுசெய்து கேமரா அனுமதியை இயக்கவும்.',
    tryAgain: 'மீண்டும் முயற்சிக்கவும்',
    useDemoScan: 'டெமோ சோதனையை இயக்கு',
    poorSignalTitle: 'தெளிவான நாடித் துடிப்பு கிடைக்கவில்லை',
    poorSignalBody: 'குறைந்த வெளிச்சம் அல்லது அசைவால் சிக்னல் பலவீனமாக இருந்தது. தவறான எண்ணைக் காட்ட மாட்டோம்.',
    poorSignalTips: [
      'வெளிச்சமான ஜன்னல் அல்லது பகல் வெளிச்சத்தை நோக்கி அமருங்கள்',
      'கை அசையாமல் இருக்க முழங்கைகளை முழங்கால் அல்லது மேசையில் ஊன்றுங்கள்',
      'நெற்றியில் முடி அல்லது கண்ணாடி இல்லாமல் பார்க்கவும்',
    ],
    continueAnyway: 'குரல் கேள்விகளுக்குச் செல்லவும்',

    questionStepLabel: 'கேள்வி',
    yesButton: 'ஆம்',
    noButton: 'இல்லை',
    speakButton: 'பேசிப் பதிலளிக்கவும்',
    listeningNow: 'கேட்கிறது… இப்போது பேசுங்கள்',
    checkingAnswer: 'உங்கள் பதிலைப் புரிந்துகொள்கிறது…',
    micNotSupported: 'இந்த உலாவியில் குரல் வசதி இல்லை. ஆம் அல்லது இல்லை தட்டவும்.',
    youSaidLabel: 'நீங்கள் கூறியது:',
    questions: {
      chest_breathlessness: {
        text: 'இப்போது நெஞ்சு வலி அல்லது மூச்சுத் திணறல் உள்ளதா?',
        spoken: 'இப்போது நெஞ்சு வலி அல்லது மூச்சுத் திணறல் உள்ளதா? ஆம் அல்லது இல்லை தட்டவும்.',
      },
      poor_sleep: {
        text: 'நேற்று இரவு தூக்கம் சரியாக வரவில்லையா?',
        spoken: 'நேற்று இரவு தூக்கம் எப்படி இருந்தது? தூக்கம் சரியாக வரவில்லையா? ஆம் அல்லது இல்லை தட்டவும்.',
      },
      fever_weakness: {
        text: 'இன்று காய்ச்சல் அல்லது அதிக சோர்வு உள்ளதா?',
        spoken: 'இன்று காய்ச்சல் அல்லது அதிக சோர்வு உள்ளதா? ஆம் அல்லது இல்லை தட்டவும்.',
      },
      heavy_bleeding: {
        text: 'இப்போது அதிக இரத்தப்போக்கு உள்ளதா?',
        spoken: 'முக்கிய சோதனை. இப்போது அதிக இரத்தப்போக்கு உள்ளதா? ஆம் அல்லது இல்லை தட்டவும்.',
      },
      severe_headache_vision: {
        text: 'கடுமையான தலைவலி அல்லது பார்வை மங்கல் உள்ளதா?',
        spoken: 'கடுமையான தலைவலி அல்லது பார்வை மங்கல் உள்ளதா? ஆம் அல்லது இல்லை தட்டவும்.',
      },
      face_hand_swelling: {
        text: 'முகம் அல்லது கைகளில் திடீர் வீக்கம் உள்ளதா?',
        spoken: 'முகம் அல்லது கைகளில் திடீர் வீக்கம் உள்ளதா? ஆம் அல்லது இல்லை தட்டவும்.',
      },
      reduced_fetal_movement: {
        text: 'குழந்தை வழக்கத்தை விடக் குறைவாக அசைகிறதா?',
        spoken: 'குழந்தை வழக்கத்தை விடக் குறைவாக அசைகிறதா? ஆம் அல்லது இல்லை தட்டவும்.',
      },
      pcos_irregular_periods: {
        text: 'உங்கள் மாதவிடாய் 2 மாதங்களுக்கு மேல் ஒழுங்கற்றதாகவோ வராமலோ உள்ளதா?',
        spoken: 'உங்கள் மாதவிடாய் இரண்டு மாதங்களுக்கு மேல் ஒழுங்கற்றதாக உள்ளதா? ஆம் அல்லது இல்லை தட்டவும்.',
      },
      pcos_pain_bleeding: {
        text: 'மாதவிடாயின் போது கடுமையான வலி அல்லது அதிக இரத்தப்போக்கு உள்ளதா?',
        spoken: 'மாதவிடாயின் போது கடுமையான வலி அல்லது அதிக இரத்தப்போக்கு உள்ளதா? ஆம் அல்லது இல்லை தட்டவும்.',
      },
      pcos_weight_acne_hair: {
        text: 'திடீர் எடை அதிகரிப்பு, முகப்பரு அல்லது முகத்தில் தேவையற்ற முடி உள்ளதா?',
        spoken: 'திடீர் எடை அதிகரிப்பு, முகப்பரு அல்லது முகத்தில் முடி உள்ளதா? ஆம் அல்லது இல்லை தட்டவும்.',
      },
    },

    resultLabels: {
      green: {
        badge: 'நன்றாக உள்ளது',
        headline: 'இப்போது எல்லாம் அமைதியாக உள்ளது',
      },
      amber: {
        badge: 'விரைவில் நலப் பணியாளரைச் சந்திக்கவும்',
        headline: 'தயவுசெய்து விரைவில் ஆஷா பணியாளர் அல்லது மருத்துவரைச் சந்திக்கவும்',
      },
      red: {
        badge: 'இன்றே மருத்துவரிடம் செல்லவும்',
        headline: 'தயவுசெய்து இன்றே மருத்துவர் அல்லது மருத்துவமனைக்குச் செல்லவும்',
      },
    },
    emergencyCall108: '108 இலவச ஆம்புலன்ஸை அழைக்கவும்',
    emergencyNearestPhc: 'அருகிலுள்ள அரசு நல மையம்',
    shareWhatsApp: 'WhatsApp-ல் பகிரவும்',
    sendSms: 'SMS மூலம் அனுப்பவும்',
    doctorSummaryBtn: 'மருத்துவர் சுருக்கம்',
    newCheckBtn: 'புதிய சோதனை தொடங்கவும்',
    vitalCards: {
      heartRate: 'இதயத் துடிப்பு',
      breathingRate: 'மூச்சு வேகம்',
      stressEstimate: 'மன அழுத்தம் (மதிப்பீடு)',
      confidenceLow: 'வெளிச்சம் குறைவு — எண் காட்டப்படவில்லை',
    },
    baselineAlerts: {
      hrHigher: 'உங்கள் இதயத் துடிப்பு வழக்கத்தை விட அதிகமாக உள்ளது.',
      hrLower: 'உங்கள் இதயத் துடிப்பு வழக்கத்தை விடக் குறைவாக உள்ளது.',
      brHigher: 'உங்கள் மூச்சு வழக்கத்தை விட வேகமாக உள்ளது.',
      usualHrIs: 'உங்கள் வழக்கமான இதயத் துடிப்பு',
    },
    fallbackResults: {
      green: {
        explanation:
          'உங்கள் இதயத் துடிப்பும் மூச்சும் அமைதியாக உள்ளன. அபாய அறிகுறிகள் இல்லை. சுத்தமான தண்ணீர் குடித்து ஓய்வெடுங்கள்.',
        oneLineReason: 'துடிப்பு, மூச்சு மற்றும் பதில்கள் அனைத்தும் சீராக உள்ளன.',
      },
      amber: {
        explanation:
          'இன்று ஒன்று அல்லது இரண்டு அளவுகள் சற்று மாறியுள்ளன. ஓய்வெடுத்து விரைவில் உங்கள் ஆஷா பணியாளர் அல்லது கிளினிக்கைச் சந்திக்கவும்.',
        oneLineReason: 'ஒரு அளவு அல்லது அறிகுறி காரணமாக நலப் பணியாளரைச் சந்திக்க வேண்டும்.',
      },
      red: {
        explanation:
          'உங்கள் சோதனையில் முக்கிய எச்சரிக்கை அறிகுறி தெரிந்துள்ளது. குடும்பத்தினருடன் இன்றே மருத்துவமனைக்குச் செல்லவும்.',
        oneLineReason: 'உடனடி மருத்துவக் கவனிப்பு தேவைப்படும் அறிகுறி உள்ளது.',
      },
    },
    maternalUrgentFallback: {
      explanation:
        'கர்ப்ப கால அபாய அறிகுறி பதிவாகியுள்ளது. தாமதிக்காமல் உடனடியாக மருத்துவமனைக்குச் செல்லவும்.',
      oneLineReason: 'கர்ப்ப கால எச்சரிக்கை அறிகுறிக்கு உடனடி மருத்துவமனை உதவி தேவை.',
    },
    pcosFallbacks: {
      calm: {
        explanation:
          'உங்கள் அளவுகள் அமைதியாக உள்ளன. தினமும் ராகி, சிறுதானியங்கள், கீரை வகைகள் மற்றும் சிறிது வெல்லம் சாப்பிட்டு நடக்கவும்.',
        oneLineReason: 'இரண்டுக்கும் குறைவான அறிகுறிகள்; உள்ளூர் சத்தான உணவு உதவும்.',
      },
      multipleSigns: {
        explanation:
          'இரண்டு அல்லது அதற்கு மேற்பட்ட மாதவிடாய் அல்லது உடல் மாற்றங்கள் உள்ளன. விரைவில் ஆஷா பணியாளர் அல்லது PHC-ஐ சந்திக்கவும்; ராகி, சிறுதானியம், கீரை மற்றும் வெல்லம் சேர்க்கவும்.',
        oneLineReason: 'இரண்டு அல்லது அதற்கு மேற்பட்ட அறிகுறிகள் உள்ளன; ஆஷா அல்லது PHC-ஐ சந்திக்கவும்.',
      },
    },
    reasonTexts: {
      maternal_danger_sign: 'கர்ப்ப கால அபாய அறிகுறி',
      pcos_multiple_signs: '2+ மாதவிடாய் / உடல் அறிகுறிகள்',
      pcos_single_sign: 'ஒரு மாதவிடாய் அறிகுறி',
      chest_or_breathing_symptom: 'நெஞ்சு வலி அல்லது மூச்சுத் திணறல்',
      very_high_hr: 'இதயத் துடிப்பு மிக வேகமாக உள்ளது (>120)',
      very_low_hr: 'இதயத் துடிப்பு மிக மெதுவாக உள்ளது (<45)',
      elevated_hr: 'இதயத் துடிப்பு சற்று அதிகம் (>100)',
      low_hr: 'இதயத் துடிப்பு 50க்குக் கீழ் உள்ளது',
      very_fast_breathing: 'மூச்சு மிக வேகமாக உள்ளது (>30)',
      fast_breathing: 'மூச்சு வேகமாக உள்ளது (>24)',
      fever_or_weakness: 'இன்று காய்ச்சல் அல்லது சோர்வு',
      poor_sleep: 'நேற்று இரவு தூக்கம் சரியில்லை',
      high_stress_estimate: 'அதிக மன அழுத்த மதிப்பீடு',
      hr_higher_than_baseline: 'துடிப்பு உங்கள் வழக்கத்தை விட அதிகம்',
      hr_lower_than_baseline: 'துடிப்பு உங்கள் வழக்கத்தை விடக் குறைவு',
      br_higher_than_baseline: 'மூச்சு உங்கள் வழக்கத்தை விட வேகமானது',
      low_signal_confidence: 'கேமரா வெளிச்சம் குறைவாக இருந்தது',
      all_calm: 'துடிப்பு, மூச்சு மற்றும் பதில்கள் அமைதியாக உள்ளன',
    },

    summaryTitle: 'NadiScan நலச் சோதனை சுருக்கம்',
    summaryDateLabel: 'தேதி & நேரம்',
    summaryPersonLabel: 'சோதனை செய்யப்பட்டவர்',
    summaryVitalsHeading: 'கேமரா அளவீடுகள்',
    summaryAnswersHeading: 'அளிக்கப்பட்ட பதில்கள்',
    summaryResultHeading: 'சோதனை முடிவு',
    summaryQuestionsHeading: 'மருத்துவரிடம் கேட்க வேண்டிய கேள்விகள்',
    summaryPrintBtn: 'அச்சிடு / PDF சேமி',
    summaryLoadingQuestions: 'மருத்துவருக்கான எளிய கேள்விகள் தயாராகின்றன…',
    fallbackDoctorQuestions: {
      general: [
        'என் வயதுக்கு என் இதயத் துடிப்பும் மூச்சும் சரியாக உள்ளனவா?',
        'இன்று இரத்த அழுத்தம் அல்லது இரத்தப் பரிசோதனை செய்ய வேண்டுமா?',
        'அடுத்த சில நாட்களுக்கு எவ்வளவு ஓய்வையும் தண்ணீரையும் எடுக்க வேண்டும்?',
        'எந்த அறிகுறிகள் வந்தால் உடனே திரும்ப வர வேண்டும்?',
      ],
      pregnant: [
        'தாயும் சேயும் இப்போது பாதுகாப்பாக உள்ளார்களா?',
        'இப்போது பிபி, சிறுநீர் அல்லது ஹீமோகுளோபின் பரிசோதனை தேவையா?',
        'எந்த அறிகுறிகள் வந்தால் உடனே மருத்துவமனைக்கு வர வேண்டும்?',
        'ஆஷா பணியாளர் அடுத்து எப்போது பார்க்க வேண்டும்?',
      ],
      pcos: [
        'ஒழுங்கற்ற மாதவிடாய் அல்லது வலிக்கு ஹீமோகுளோபின் அல்லது தைராய்டு சோதனை தேவையா?',
        'ராகி, சிறுதானியம் மற்றும் கீரையுடன் தினசரி உணவு எப்படி இருக்க வேண்டும்?',
        'அடுத்த முறை PHC-க்கு எப்போது வர வேண்டும்?',
        'எந்த அறிகுறிகள் வந்தால் உடனே மருத்துவரைப் பார்க்க வேண்டும்?',
      ],
    },

    historyTitle: 'பழைய சோதனைகள் & என் வழக்கமான அளவு',
    historyEmptyTitle: 'இன்னும் சோதனைகள் இல்லை',
    historyEmptyBody: 'உங்கள் முதல் முடிவைச் சேமிக்க 60 வினாடி சோதனையை முடிக்கவும்.',
    historyNeedMore: 'இந்த சுயவிவரத்தின் வழக்கமான அளவைக் காண 3 தெளிவான சோதனைகளை முடிக்கவும்.',
    historyBaselineReady: 'வழக்கமான அளவு தயாராக உள்ளது',
    historyTrendTitle: 'இதயத் துடிப்பு போக்கு',
    historyPastChecks: 'இந்த சுயவிவரத்தில் சேமித்தவை',
    historyClearBtn: 'வரலாற்றை அழிக்கவும்',
    historyStartCheckBtn: 'புதிய சோதனை தொடங்கவும்',
    localProfilesHeading: 'இந்தத் தொலைபேசியில் குடும்ப சுயவிவரங்கள்',
    addProfileBtn: 'சுயவிவரம் சேர்',
    profileDefaultPrefix: 'சுயவிவரம்',
    todaysQueueTitle: 'இன்றைய கிராம முகாம் வரிசை',
    todaysQueueEmpty: 'இன்று கிராம சோதனைகள் எதுவும் பதிவாகவில்லை.',
    exportAllReportsBtn: 'அனைத்து அறிக்கைகளையும் ஏற்றுமதி செய்',
    exportedCopiedNote: 'ஒருங்கிணைந்த அறிக்கை நகலெடுக்கப்பட்டது.',
  },

  te: {
    appName: 'NadiScan',
    tagline: 'ప్రతి ఫోన్ ఒక ఆరోగ్య తనిఖీ కేంద్రం',
    back: 'వెనుకకు',
    listenAgain: 'మళ్ళీ వినండి',
    demoModeOn: 'డెమో మోడ్: ఆన్',
    demoModeOff: 'డెమో మోడ్',
    quickHide: 'వెంటనే దాచు',
    calculatorTitle: 'కాలిక్యులేటర్',
    calculatorReturnHint: 'తిరిగి రావడానికి = రెండుసార్లు నొక్కండి లేదా అన్‌లాక్ చేయండి',
    offlineNote: 'ఆఫ్‌లైన్ మోడ్ — ప్రాథమిక తనిఖీ పనిచేస్తోంది',
    screeningDisclaimer: 'NadiScan ప్రాథమిక తనిఖీ సహాయం మాత్రమే, వైద్య నిర్ధారణ కాదు.',

    languageTitle: 'మీ భాషను ఎంచుకోండి',
    languageSpokenPrompt: 'నాడీస్కాన్‌కు స్వాగతం. దయచేసి మీ భాషను ఎంచుకోండి.',
    ashaCampModeLabel: 'ఆశా కార్యకర్త మోడ్',
    ashaCampModeSub: 'గ్రామ శిబిరంలో వేగవంతమైన తనిఖీలు & రోజువారీ జాబితా',

    profileTitle: 'ఈరోజు ఎవరికి తనిఖీ చేస్తున్నారు?',
    profileSubtitle: 'కింద ఒక పెద్ద కార్డ్ నొక్కండి',
    profileSpokenPrompt:
      'ఈరోజు ఎవరికి తనిఖీ? నాకు, గర్భిణీ స్త్రీ, పెద్దవారు మరియు కుటుంబ సభ్యులు, లేదా పీరియడ్స్ మరియు పీసీఓఎస్ తనిఖీ.',
    profiles: {
      myself: {
        title: 'నాకు',
        subtitle: '60 సెకన్ల నా ఆరోగ్య తనిఖీ',
      },
      pregnant: {
        title: 'గర్భిణీ స్త్రీ',
        subtitle: 'తల్లి మరియు శిశువు భద్రత ప్రశ్నలు ఉంటాయి',
      },
      elder: {
        title: 'పెద్దవారు / కుటుంబ సభ్యులు',
        subtitle: 'తల్లిదండ్రులు లేదా కుటుంబం కోసం సులభమైన తనిఖీ',
      },
      pcos: {
        title: 'పీరియడ్ / పీసీఓఎస్ తనిఖీ',
        subtitle: 'నెలసరి, నొప్పి & స్థానిక ఆహార సలహా',
      },
    },
    viewHistoryLink: 'నా పాత తనిఖీలు & సాధారణ స్థాయి',
    activeFamilyProfileLabel: 'ప్రొఫైల్',

    privacyTitle: 'మీ గోప్యత సురక్షితం',
    privacyStatement: 'మీ ముఖం వీడియో ఎప్పుడూ మీ ఫోన్ నుండి బయటకు వెళ్ళదు.',
    privacySubnote:
      'కెమెరా మీ ఫోన్ లోపల చర్మంపై చిన్న వెలుతురు మార్పులను మాత్రమే చూస్తుంది. ఫోటోలు లేదా వీడియోలు ఎక్కడా సేవ్ కావు.',
    privacyAction: '30 సెకన్ల ముఖ తనిఖీ ప్రారంభించండి',

    scanTitle: '30 సెకన్ల ముఖ తనిఖీ',
    scanReadyPrompt: 'దయచేసి వెలుతురు వైపు చూసి, ఫోన్ కదలకుండా 30 సెకన్లు నిశ్చలంగా ఉండండి.',
    scanStartButton: 'తనిఖీ ప్రారంభించండి',
    scanSecondsLeft: 'సెకన్లు మిగిలాయి',
    scanCoaching: {
      holdStill: 'కదలకుండా ఉండండి',
      faceLight: 'వెలుతురు వైపు చూడండి',
      brighterPlace: 'ఎక్కువ వెలుతురు ఉన్న చోటుకు వెళ్ళండి',
      keepGoing: 'చాలా బాగుంది, అలాగే ఉండండి',
      findingFace: 'మీ ముఖాన్ని వృత్తం లోపల ఉంచండి',
      demoRunning: 'డెమో తనిఖీ నడుస్తోంది',
    },
    scanMetrics: {
      heartRate: 'గుండె వేగం',
      breathing: 'శ్వాస వేగం',
      bpmUnit: 'BPM',
      rpmUnit: 'శ్వాసలు/నిమిషం',
      stressEstimateLabel: 'ఒత్తిడి (అంచనా)',
      stressValues: {
        calm: 'ప్రశాంతం (అంచనా)',
        mild: 'కొంచెం ఒత్తిడి (అంచనా)',
        high: 'ఎక్కువ ఒత్తిడి (అంచనా)',
      },
      signalQuality: 'సిగ్నల్',
      goodSignal: 'మంచి వెలుతురు',
      weakSignal: 'తక్కువ వెలుతురు',
    },
    cameraDeniedTitle: 'కెమెరా అనుమతి కావాలి',
    cameraDeniedBody:
      'మీ ముఖంపై నాడి వెలుతురును చూడటానికి బ్రౌజర్‌లో కెమెరా అనుమతి ఇవ్వండి. వెలుతురు ఉన్న కిటికీ దగ్గర కూర్చోండి.',
    cameraDeniedSpoken: 'కెమెరా అనుమతి ఆఫ్‌లో ఉంది. దయచేసి కెమెరా అనుమతి ఇవ్వండి.',
    tryAgain: 'మళ్ళీ ప్రయత్నించండి',
    useDemoScan: 'డెమో తనిఖీ వాడండి',
    poorSignalTitle: 'స్పష్టమైన నాడి చదవలేకపోయాము',
    poorSignalBody: 'తక్కువ వెలుతురు లేదా కదలిక వల్ల సిగ్నల్ బలహీనంగా ఉంది. మేము తప్పు సంఖ్య చూపించము.',
    poorSignalTips: [
      'వెలుతురు ఉన్న కిటికీ లేదా పగటి వెలుతురు వైపు కూర్చోండి',
      'చేతులు కదలకుండా మోచేతులను మోకాళ్ళు లేదా బల్లపై ఆనించండి',
      'నుదుటిపై జుట్టు లేదా కళ్ళద్దాలు లేకుండా చూడండి',
    ],
    continueAnyway: 'మాట్లాడే ప్రశ్నలకు వెళ్ళండి',

    questionStepLabel: 'ప్రశ్న',
    yesButton: 'అవును',
    noButton: 'కాదు',
    speakButton: 'మాట్లాడి సమాధానం చెప్పండి',
    listeningNow: 'వింటున్నాము… దయచేసి మాట్లాడండి',
    checkingAnswer: 'మీ సమాధానం అర్థం చేసుకుంటున్నాము…',
    micNotSupported: 'ఈ బ్రౌజర్‌లో వాయిస్ పనిచేయదు. దయచేసి అవును లేదా కాదు నొక్కండి.',
    youSaidLabel: 'మీరు చెప్పింది:',
    questions: {
      chest_breathlessness: {
        text: 'ఇప్పుడు మీకు ఛాతీలో అసౌకర్యం లేదా శ్వాస తీసుకోవడంలో ఇబ్బంది ఉందా?',
        spoken: 'ఇప్పుడు ఛాతీలో అసౌకర్యం లేదా శ్వాస ఇబ్బంది ఉందా? అవును లేదా కాదు నొక్కండి.',
      },
      poor_sleep: {
        text: 'నిన్న రాత్రి మీకు నిద్ర సరిగ్గా పట్టలేదా?',
        spoken: 'నిన్న రాత్రి నిద్ర ఎలా ఉంది? సరిగ్గా నిద్రపట్టలేదా? అవును లేదా కాదు నొక్కండి.',
      },
      fever_weakness: {
        text: 'ఈరోజు మీకు జ్వరం లేదా ఎక్కువ నీరసం ఉందా?',
        spoken: 'ఈరోజు మీకు జ్వరం లేదా ఎక్కువ నీరసం ఉందా? అవును లేదా కాదు నొక్కండి.',
      },
      heavy_bleeding: {
        text: 'ఇప్పుడు ఎక్కువ రక్తస్రావం అవుతోందా?',
        spoken: 'ముఖ్య తనిఖీ. ఇప్పుడు ఎక్కువ రక్తస్రావం అవుతోందా? అవును లేదా కాదు నొక్కండి.',
      },
      severe_headache_vision: {
        text: 'తీవ్రమైన తలనొప్పి లేదా కళ్ళు మసకబారడం ఉందా?',
        spoken: 'తీవ్రమైన తలనొప్పి లేదా కళ్ళు మసకబారడం ఉందా? అవును లేదా కాదు నొక్కండి.',
      },
      face_hand_swelling: {
        text: 'ముఖం లేదా చేతులపై అకస్మాత్తుగా వాపు కనిపిస్తోందా?',
        spoken: 'ముఖం లేదా చేతులపై అకస్మాత్తుగా వాపు కనిపిస్తోందా? అవును లేదా కాదు నొక్కండి.',
      },
      reduced_fetal_movement: {
        text: 'కడుపులో బిడ్డ ఎప్పటికంటే తక్కువగా కదులుతోందా?',
        spoken: 'కడుపులో బిడ్డ ఎప్పటికంటే తక్కువగా కదులుతోందా? అవును లేదా కాదు నొక్కండి.',
      },
      pcos_irregular_periods: {
        text: 'మీ నెలసరి 2 నెలలకు పైగా క్రమరహితంగా ఉందా లేదా ఆగిపోయిందా?',
        spoken: 'మీ నెలసరి రెండు నెలలకు పైగా క్రమరహితంగా ఉందా? అవును లేదా కాదు నొక్కండి.',
      },
      pcos_pain_bleeding: {
        text: 'నెలసరి సమయంలో తీవ్రమైన నొప్పి లేదా ఎక్కువ రక్తస్రావం అవుతుందా?',
        spoken: 'నెలసరి సమయంలో తీవ్రమైన నొప్పి లేదా ఎక్కువ రక్తస్రావం అవుతుందా? అవును లేదా కాదు నొక్కండి.',
      },
      pcos_weight_acne_hair: {
        text: 'అకస్మాత్తుగా బరువు పెరగడం, మొటిమలు లేదా ముఖంపై అవాంఛిత వెంట్రుకలు గమనించారా?',
        spoken: 'అకస్మాత్తుగా బరువు పెరగడం, మొటిమలు లేదా ముఖంపై వెంట్రుకలు గమనించారా? అవును లేదా కాదు నొక్కండి.',
      },
    },

    resultLabels: {
      green: {
        badge: 'బాగున్నట్లు ఉంది',
        headline: 'ఇప్పుడు అంతా ప్రశాంతంగా ఉంది',
      },
      amber: {
        badge: 'త్వరలో ఆరోగ్య కార్యకర్తను కలవండి',
        headline: 'దయచేసి త్వరలో ఆశా దీదీ లేదా క్లినిక్‌ను కలవండి',
      },
      red: {
        badge: 'ఈరోజే డాక్టర్ దగ్గరకు వెళ్ళండి',
        headline: 'దయచేసి ఈరోజే డాక్టర్ లేదా ఆసుపత్రికి వెళ్ళండి',
      },
    },
    emergencyCall108: '108 ఉచిత అంబులెన్స్‌కు కాల్ చేయండి',
    emergencyNearestPhc: 'దగ్గరలోని ప్రభుత్వ ఆరోగ్య కేంద్రం',
    shareWhatsApp: 'WhatsApp లో పంపండి',
    sendSms: 'SMS ద్వారా పంపండి',
    doctorSummaryBtn: 'డాక్టర్ సారాంశం',
    newCheckBtn: 'కొత్త తనిఖీ ప్రారంభించండి',
    vitalCards: {
      heartRate: 'గుండె వేగం',
      breathingRate: 'శ్వాస వేగం',
      stressEstimate: 'ఒత్తిడి (అంచనా)',
      confidenceLow: 'వెలుతురు తక్కువ — సంఖ్య చూపలేదు',
    },
    baselineAlerts: {
      hrHigher: 'మీ గుండె వేగం మీ సాధారణం కంటే ఎక్కువగా ఉంది.',
      hrLower: 'మీ గుండె వేగం మీ సాధారణం కంటే తక్కువగా ఉంది.',
      brHigher: 'మీ శ్వాస మీ సాధారణం కంటే వేగంగా ఉంది.',
      usualHrIs: 'మీ సాధారణ గుండె వేగం',
    },
    fallbackResults: {
      green: {
        explanation:
          'మీ గుండె వేగం మరియు శ్వాస ప్రశాంతంగా ఉన్నాయి. ప్రమాద సంకేతాలు లేవు. మంచి నీరు తాగి విశ్రాంతి తీసుకోండి.',
        oneLineReason: 'నాడి, శ్వాస మరియు మీ సమాధానాలు అన్నీ సాధారణంగా ఉన్నాయి.',
      },
      amber: {
        explanation:
          'ఈరోజు ఒకటి రెండు అంశాలు కొంచెం వేరుగా ఉన్నాయి. విశ్రాంతి తీసుకొని త్వరలో మీ ఆశా కార్యకర్త లేదా ఆసుపత్రిలో చూపించుకోండి.',
        oneLineReason: 'కొలత లేదా లక్షణం వల్ల ఆరోగ్య కార్యకర్త పరీక్ష అవసరం.',
      },
      red: {
        explanation:
          'మీ తనిఖీలో ముఖ్యమైన హెచ్చరిక సంకేతం కనిపించింది. కుటుంబ సభ్యులతో కలిసి ఈరోజే డాక్టర్ లేదా ఆసుపత్రికి వెళ్ళండి.',
        oneLineReason: 'ఈరోజు తక్షణ వైద్య సహాయం అవసరమైన సంకేతం ఉంది.',
      },
    },
    maternalUrgentFallback: {
      explanation:
        'గర్భధారణలో ప్రమాద సంకేతం ఉంది. ఆలస్యం చేయకుండా వెంటనే ఆసుపత్రికి లేదా డాక్టర్ దగ్గరకు వెళ్ళండి.',
      oneLineReason: 'గర్భధారణ హెచ్చరిక సంకేతానికి వెంటనే ఆసుపత్రి సంరక్షణ అవసరం.',
    },
    pcosFallbacks: {
      calm: {
        explanation:
          'మీ కొలతలు ప్రశాంతంగా ఉన్నాయి. రోజూ రాగులు, చిరుధాన్యాలు, ఆకుకూరలు మరియు కొద్దిగా బెల్లం తీసుకుంటూ నడవండి.',
        oneLineReason: 'రెండు కంటే తక్కువ సంకేతాలు ఉన్నాయి; స్థానిక పౌష్టిక ఆహారం మేలు చేస్తుంది.',
      },
      multipleSigns: {
        explanation:
          'రెండు లేదా అంతకంటే ఎక్కువ నెలసరి లేదా శరీర మార్పులు ఉన్నాయి. త్వరలో మీ ఆశా కార్యకర్త లేదా PHCని కలవండి; రాగులు, చిరుధాన్యాలు, ఆకుకూరలు మరియు బెల్లం తినండి.',
        oneLineReason: 'రెండు లేదా అంతకంటే ఎక్కువ సంకేతాలు ఉన్నాయి; ఆశా లేదా PHCని కలవండి.',
      },
    },
    reasonTexts: {
      maternal_danger_sign: 'గర్భధారణ ప్రమాద సంకేతం',
      pcos_multiple_signs: '2+ నెలసరి / శరీర సంకేతాలు',
      pcos_single_sign: 'ఒక నెలసరి సంకేతం',
      chest_or_breathing_symptom: 'ఛాతీ అసౌకర్యం లేదా శ్వాస ఇబ్బంది',
      very_high_hr: 'గుండె వేగం చాలా ఎక్కువగా ఉంది (>120)',
      very_low_hr: 'గుండె వేగం చాలా తక్కువగా ఉంది (<45)',
      elevated_hr: 'గుండె వేగం కొంచెం ఎక్కువ (>100)',
      low_hr: 'గుండె వేగం 50 కంటే తక్కువ',
      very_fast_breathing: 'శ్వాస చాలా వేగంగా ఉంది (>30)',
      fast_breathing: 'శ్వాస వేగంగా ఉంది (>24)',
      fever_or_weakness: 'ఈరోజు జ్వరం లేదా నీరసం',
      poor_sleep: 'నిన్న రాత్రి నిద్ర సరిగ్గా లేదు',
      high_stress_estimate: 'ఒత్తిడి ఎక్కువగా ఉన్న అంచనా',
      hr_higher_than_baseline: 'గుండె వేగం మీ సాధారణం కంటే ఎక్కువ',
      hr_lower_than_baseline: 'గుండె వేగం మీ సాధారణం కంటే తక్కువ',
      br_higher_than_baseline: 'శ్వాస మీ సాధారణం కంటే వేగం',
      low_signal_confidence: 'కెమెరా వెలుతురు తక్కువగా ఉంది',
      all_calm: 'గుండె వేగం, శ్వాస మరియు సమాధానాలు ప్రశాంతంగా ఉన్నాయి',
    },

    summaryTitle: 'NadiScan ఆరోగ్య తనిఖీ సారాంశం',
    summaryDateLabel: 'తేదీ & సమయం',
    summaryPersonLabel: 'తనిఖీ చేసిన వ్యక్తి',
    summaryVitalsHeading: 'కెమెరా కొలతలు',
    summaryAnswersHeading: 'ఇచ్చిన సమాధానాలు',
    summaryResultHeading: 'తనిఖీ ఫలితం',
    summaryQuestionsHeading: 'డాక్టర్‌ను అడగవలసిన ప్రశ్నలు',
    summaryPrintBtn: 'ప్రింట్ / PDF సేవ్ చేయండి',
    summaryLoadingQuestions: 'డాక్టర్ కోసం సులభమైన ప్రశ్నలు సిద్ధమవుతున్నాయి…',
    fallbackDoctorQuestions: {
      general: [
        'నా వయసుకు నా గుండె వేగం మరియు శ్వాస సరిగ్గా ఉన్నాయా?',
        'ఈరోజు నేను బీపీ లేదా రక్త పరీక్ష చేయించుకోవాలా?',
        'రాబోయే కొద్ది రోజులు నేను ఎంత విశ్రాంతి మరియు నీరు తీసుకోవాలి?',
        'ఏ లక్షణాలు కనిపిస్తే వెంటనే మళ్ళీ రావాలి?',
      ],
      pregnant: [
        'తల్లి మరియు బిడ్డ ఇద్దరూ ఈరోజు సురక్షితంగా ఉన్నారా?',
        'ఇప్పుడు బీపీ, మూత్రం లేదా హిమోగ్లోబిన్ పరీక్ష అవసరమా?',
        'ఏ లక్షణాలు కనిపిస్తే వెంటనే ఆసుపత్రికి రావాలి?',
        'ఆశా కార్యకర్త మళ్ళీ ఎప్పుడు చూడాలి?',
      ],
      pcos: [
        'క్రమరహిత నెలసరి లేదా నొప్పికి హిమోగ్లోబిన్ లేదా థైరాయిడ్ పరీక్ష అవసరమా?',
        'రాగులు, చిరుధాన్యాలు, ఆకుకూరలతో రోజువారీ ఆహారం ఎలా ఉండాలి?',
        'తదుపరిసారి PHCకి ఎప్పుడు వెళ్ళాలి?',
        'ఏ లక్షణాలు కనిపిస్తే వెంటనే డాక్టర్‌ను కలవాలి?',
      ],
    },

    historyTitle: 'పాత తనిఖీలు & నా సాధారణ స్థాయి',
    historyEmptyTitle: 'ఇంకా పాత తనిఖీలు లేవు',
    historyEmptyBody: 'మీ మొదటి ఫలితాన్ని సేవ్ చేయడానికి 60 సెకన్ల తనిఖీ పూర్తి చేయండి.',
    historyNeedMore: 'ఈ ప్రొఫైల్ సాధారణ స్థాయిని చూడటానికి 3 స్పష్టమైన తనిఖీలు పూర్తి చేయండి.',
    historyBaselineReady: 'వ్యక్తిగత సాధారణ స్థాయి సిద్ధంగా ఉంది',
    historyTrendTitle: 'గుండె వేగం ధోరణి',
    historyPastChecks: 'ఈ ప్రొఫైల్ కోసం సేవ్ చేసినవి',
    historyClearBtn: 'చరిత్రను తొలగించండి',
    historyStartCheckBtn: 'కొత్త తనిఖీ ప్రారంభించండి',
    localProfilesHeading: 'ఈ ఫోన్‌లో కుటుంబ ప్రొఫైల్‌లు',
    addProfileBtn: 'ప్రొఫైల్ జోడించు',
    profileDefaultPrefix: 'ప్రొఫైల్',
    todaysQueueTitle: 'నేటి గ్రామ శిబిరం జాబితా',
    todaysQueueEmpty: 'నేడు ఇంకా గ్రామ శిబిర తనిఖీలు నమోదు కాలేదు.',
    exportAllReportsBtn: 'అన్ని రిపోర్టులను ఎగుమతి చేయండి',
    exportedCopiedNote: 'పూర్తి నివేదిక సిద్ధమైంది మరియు కాపీ చేయబడింది.',
  },
};

export function getLanguageNameEnglish(code: LanguageCode): string {
  switch (code) {
    case 'hi':
      return 'Hindi (हिन्दी)';
    case 'kn':
      return 'Kannada (ಕನ್ನಡ)';
    case 'ta':
      return 'Tamil (தமிழ்)';
    case 'te':
      return 'Telugu (తెలుగు)';
    default:
      return 'English';
  }
}
