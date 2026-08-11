import { Language } from '../types';

export interface UIStrings {
  appName: string;
  tagline: string;
  farmerInfoTitle: string;
  cropNameLabel: string;
  cropNamePlaceholder: string;
  locationLabel: string;
  locationPlaceholder: string;
  useCurrentLocation: string;
  quickCropSelect: string;
  diseaseDetectionTitle: string;
  dragDropText: string;
  dragDropSubtext: string;
  orUploadFromDevice: string;
  useCamera: string;
  trySamplePhotos: string;
  analyzeButton: string;
  analyzingButton: string;
  weatherTitle: string;
  temperature: string;
  humidity: string;
  rainProb: string;
  windSpeed: string;
  threeDayForecast: string;
  aiDiagnosisTitle: string;
  diseaseIdentified: string;
  confidence: string;
  symptoms: string;
  possibleCauses: string;
  treatmentTitle: string;
  recommendedTreatment: string;
  organicAlternatives: string;
  preventionSteps: string;
  safetyWarning: string;
  climateActionTitle: string;
  actNow: string;
  wait: string;
  weatherSuitability: string;
  bestTreatmentWindow: string;
  listenAudio: string;
  stopAudio: string;
  selectLanguage: string;
  removeImage: string;
  cameraModalTitle: string;
  takePhoto: string;
  cancel: string;
  healthyCrop: string;
  sampleBadge: string;
  noImageError: string;
  serverError: string;
  scanModeLeaf: string;
  scanModeSoil: string;
  soilTitle: string;
  soilType: string;
  phLevel: string;
  npkStatus: string;
  moisture: string;
  organicCarbon: string;
  suitableCrops: string;
  soilAmendments: string;
  healthScore: string;
  diagnosisActionableTitle: string;
  waterRiskTitle: string;
  farmerActionPlanTitle: string;
  scanAgain: string;
  askAiAssistant: string;
  askAiModalTitle: string;
  voiceInputTooltip: string;
  speakAnswer: string;
  farmDashboard: string;
  farmerProfile: string;
}

export const translations: Record<Language, UIStrings> = {
  en: {
    appName: "CropWorld",
    tagline: "From Field Image to Climate-Smart Action",
    farmerInfoTitle: "Farmer & Crop Details",
    cropNameLabel: "Crop Name",
    cropNamePlaceholder: "e.g. Tomato, Rice, Cotton, Wheat",
    locationLabel: "Field Location",
    locationPlaceholder: "e.g. Guntur, Andhra Pradesh",
    useCurrentLocation: "Use Current Location",
    quickCropSelect: "Popular Crops:",
    diseaseDetectionTitle: "Leaf Image & Disease Analysis",
    dragDropText: "Drag & drop leaf photo here",
    dragDropSubtext: "Supports JPG, PNG, WEBP (Clear close-up photo of infected leaf recommended)",
    orUploadFromDevice: "Browse File",
    useCamera: "Take Live Photo",
    trySamplePhotos: "Try Sample Infected Leaves:",
    analyzeButton: "Analyze Crop Leaf",
    analyzingButton: "Analyzing Image with AI...",
    weatherTitle: "Local Field Weather",
    temperature: "Temperature",
    humidity: "Humidity",
    rainProb: "Rain Risk",
    windSpeed: "Wind Speed",
    threeDayForecast: "3-Day Weather Forecast",
    aiDiagnosisTitle: "AI Diagnosis Results",
    diseaseIdentified: "Diagnosed Condition",
    confidence: "AI Confidence",
    symptoms: "Observed Symptoms",
    possibleCauses: "Possible Causes & Pathogens",
    treatmentTitle: "Treatment & Recovery Plan",
    recommendedTreatment: "Recommended Action & Spray Dosage",
    organicAlternatives: "Eco-Friendly / Organic Options",
    preventionSteps: "Long-term Prevention Practices",
    safetyWarning: "Important Farmer Safety Guidelines",
    climateActionTitle: "Climate-Smart Action Advice",
    actNow: "ACT NOW",
    wait: "WAIT TO SPRAY",
    weatherSuitability: "Field Spraying Suitability",
    bestTreatmentWindow: "Optimal Spraying Window",
    listenAudio: "Read Advice Aloud",
    stopAudio: "Stop Reading",
    selectLanguage: "Language",
    removeImage: "Remove Image",
    cameraModalTitle: "Capture Field Leaf Photo",
    takePhoto: "Capture Image",
    cancel: "Cancel",
    healthyCrop: "Healthy Crop Leaf detected!",
    sampleBadge: "Sample Leaf",
    noImageError: "Please upload or select a crop leaf image first.",
    serverError: "Unable to analyze leaf image. Showing field recommendation.",
    scanModeLeaf: "🍃 Leaf Pathology",
    scanModeSoil: "🪴 Soil Health & NPK",
    soilTitle: "Soil Health & Nutrient Report",
    soilType: "Soil Classification",
    phLevel: "Soil pH Balance",
    npkStatus: "NPK Nutrient Profile",
    moisture: "Soil Moisture",
    organicCarbon: "Organic Carbon Content",
    suitableCrops: "Top Crop Recommendations",
    soilAmendments: "Recommended Soil Amendments & Fertilizers",
    healthScore: "Soil Vitality Score",
    diagnosisActionableTitle: "Immediate Field Actions Required",
    waterRiskTitle: "Water-Logging & Fungal Spore Risk Alert",
    farmerActionPlanTitle: "7-Day Farmer Action Plan & Recovery Checklist",
    scanAgain: "Scan Another Crop / Soil",
    askAiAssistant: "Ask AI Crop Assistant",
    askAiModalTitle: "AI Farming Assistant & Voice Helper",
    voiceInputTooltip: "Speak your question in local language",
    speakAnswer: "Read Response Aloud",
    farmDashboard: "Farm Executive Dashboard",
    farmerProfile: "Farmer Profile & Field Card",
  },
  te: {
    appName: "క్రాప్ వరల్డ్ (CropWorld)",
    tagline: "పొలం చిత్రం నుండి వాతావరణ-అనుకూల చర్యల వరకు",
    farmerInfoTitle: "రైతు మరియు పంట వివరాలు",
    cropNameLabel: "పంట పేరు",
    cropNamePlaceholder: "ఉదా: టమాటో, వరి, ప్రత్తి, గోధుమ",
    locationLabel: "పొలం ప్రదేశం",
    locationPlaceholder: "ఉదా: గుంటూరు, ఆంధ్రప్రదేశ్",
    useCurrentLocation: "ప్రస్తుత ప్రదేశాన్ని ఉపయోగించండి",
    quickCropSelect: "ముఖ్యమైన పంటలు:",
    diseaseDetectionTitle: "ఆకు చిత్రం & చీడపీడల గుర్తింపు",
    dragDropText: "ఆకు ఫోటోను ఇక్కడ వేయండి (Drag & Drop)",
    dragDropSubtext: "బాగా కనిపించే వ్యాధి సోకిన ఆకు ఫోటోను అప్‌లోడ్ చేయండి",
    orUploadFromDevice: "ఫోటో ఎంచుకోండి",
    useCamera: "కెమెరాతో తీయండి",
    trySamplePhotos: "నమూనా ఆకుల ద్వారా పరీక్షించండి:",
    analyzeButton: "పంటను విశ్లేషించండి",
    analyzingButton: "విశ్లేషిస్తోంది...",
    weatherTitle: "పొలం వద్ద వాతావరణం",
    temperature: "ఉష్ణోగ్రత",
    humidity: "తేమ శాతం",
    rainProb: "వర్షపాతం అవకాశం",
    windSpeed: "గాలి వేగం",
    threeDayForecast: "3 రోజుల వాతావరణ అంచనా",
    aiDiagnosisTitle: "AI వ్యాధి నిర్ధారణ",
    diseaseIdentified: "గుర్తించిన వ్యాధి / చీడ",
    confidence: "AI నిశ్చయత",
    symptoms: "గమనించిన లక్షణాలు",
    possibleCauses: "సాధ్యమైన కారణాలు",
    treatmentTitle: "నివారణ మరియు నివారణ మార్గాలు",
    recommendedTreatment: "సిఫార్సు చేసిన మందులు & మోతాదు",
    organicAlternatives: "సేంద్రీయ నివారణ మార్గాలు",
    preventionSteps: "రాబోయే కాలంలో తీసుకోవాల్సిన జాగ్రత్తలు",
    safetyWarning: "రైతు భద్రతా హెచ్చరికలు",
    climateActionTitle: "వాతావరణ-అనుకూల చర్యల సలహా",
    actNow: "ఇప్పుడే చేయండి",
    wait: "వేచి ఉండండి (ఆగండి)",
    weatherSuitability: "పిచికారీకి అనుకూలత",
    bestTreatmentWindow: "మందు పిచికారీ చేయడానికి ఉత్తమ సమయం",
    listenAudio: "సలహాను వినండి (వాయిస్)",
    stopAudio: "వాయిస్ ఆపండి",
    selectLanguage: "భాష",
    removeImage: "చిత్రాన్ని తొలగించు",
    cameraModalTitle: "ఆకు ఫోటో తీయండి",
    takePhoto: "ఫోటో తీయి",
    cancel: "రద్దు చేయి",
    healthyCrop: "ఆరోగ్యకరమైన ఆకుగా గుర్తించబడింది!",
    sampleBadge: "నమూనా ఫోటో",
    noImageError: "దయచేసి ఆకు ఫోటోను అప్‌లోడ్ చేయండి లేదా ఎంచుకోండి.",
    serverError: "విశ్లేషణలో సమస్య ఏర్పడింది. క్షేత్ర స్థాయి వివరాలు చూపుతున్నాం.",
    scanModeLeaf: "🍃 ఆకు వ్యాధులు",
    scanModeSoil: "🪴 నేల సారం & NPK",
    soilTitle: "నేల పరీక్ష & పోషకాల నివేదిక",
    soilType: "నేల రకం",
    phLevel: "నేల pH స్థాయి",
    npkStatus: "NPK పోషకాల వివరాలు",
    moisture: "నేల తేమ శాతం",
    organicCarbon: "సేంద్రీయ కర్బనం",
    suitableCrops: "అనుకూలమైన పంటలు",
    soilAmendments: "నేల సారం పెంచే ఎరువులు & సలహాలు",
    healthScore: "నేల ఆరోగ్య స్కోరు",
    diagnosisActionableTitle: "తక్షణమే చేపట్టాల్సిన పొలం పనులు",
    waterRiskTitle: "నీటి ముంపు & శిలీంధ్ర తెగుళ్ల ముప్పు హెచ్చరిక",
    farmerActionPlanTitle: "7 రోజుల రైతు కార్యాచరణ ప్రణాళిక (చెక్ లీస్ట్)",
    scanAgain: "మరో ఆకు / నేల పరీక్షించండి",
    askAiAssistant: "AI పంట సహాయకుని అడగండి",
    askAiModalTitle: "AI వ్యవసాయ సహాయకుడు & వాయిస్ చాట్",
    voiceInputTooltip: "మీ ప్రశ్నను తెలుగు లేదా ఇతర భాషలో మాట్లాడండి",
    speakAnswer: "సమాధానం వినండి",
    farmDashboard: "వ్యవసాయ కార్యనిర్వాహక డాష్‌బోర్డ్",
    farmerProfile: "రైతు ప్రొఫైల్ & పొలం ఖాతా",
  },
  hi: {
    appName: "क्रॉप वर्ल्ड (CropWorld)",
    tagline: "खेत की छवि से जलवायु-अनुकूल कार्रवाई तक",
    farmerInfoTitle: "किसान और फसल विवरण",
    cropNameLabel: "फसल का नाम",
    cropNamePlaceholder: "जैसे: टमाटर, धान, कपास, गेहूं",
    locationLabel: "खेत का स्थान",
    locationPlaceholder: "जैसे: करनाल, हरियाणा",
    useCurrentLocation: "वर्तमान स्थान का उपयोग करें",
    quickCropSelect: "प्रमुख फसलें:",
    diseaseDetectionTitle: "पत्ती की छवि और रोग निदान",
    dragDropText: "पत्ती की फोटो यहाँ खींचें और छोड़ें",
    dragDropSubtext: "रोगग्रस्त पत्ती की स्पष्ट फोटो अपलोड करें",
    orUploadFromDevice: "फ़ाइल चुनें",
    useCamera: "कैमरा से फोटो लें",
    trySamplePhotos: "नमूना पत्ती फोटो आज़माएं:",
    analyzeButton: "फसल की जांच करें",
    analyzingButton: "AI जांच कर रहा है...",
    weatherTitle: "स्थानीय खेत का मौसम",
    temperature: "तापमान",
    humidity: "नमी (आर्द्रता)",
    rainProb: "बारिश की संभावना",
    windSpeed: "हवा की गति",
    threeDayForecast: "3-दिवसीय मौसम पूर्वानुमान",
    aiDiagnosisTitle: "AI निदान परिणाम",
    diseaseIdentified: "निदान की गई बीमारी",
    confidence: "AI विश्वास दर",
    symptoms: "देखे गए लक्षण",
    possibleCauses: "संभावित कारण और कारक",
    treatmentTitle: "उपचार और रोकथाम योजना",
    recommendedTreatment: "अनुशंसित दवा और छिड़काव की खुराक",
    organicAlternatives: "जैविक और प्राकृतिक उपाय",
    preventionSteps: "दीर्घकालिक रोकथाम के उपाय",
    safetyWarning: "किसान सुरक्षा निर्देश",
    climateActionTitle: "जलवायु-स्मार्ट कार्रवाई सलाह",
    actNow: "अभी छिड़काव करें",
    wait: "अभी रुकें (प्रतीक्षा करें)",
    weatherSuitability: "छिड़काव के लिए मौसम की अनुकूलता",
    bestTreatmentWindow: "छिड़काव का सबसे उत्तम समय",
    listenAudio: "सलाह सुनें (वॉइस)",
    stopAudio: "आवाज बंद करें",
    selectLanguage: "भाषा",
    removeImage: "फोटो हटाएं",
    cameraModalTitle: "पत्ती की लाइव फोटो लें",
    takePhoto: "फोटो लें",
    cancel: "रद्द करें",
    healthyCrop: "स्वस्थ फसल पत्ती पाई गई!",
    sampleBadge: "सैंपल फोटो",
    noImageError: "कृपया पहले पत्ती की फोटो अपलोड या चुनें।",
    serverError: "जांच में समस्या आई। डिफ़ॉल्ट सिफारिशें दिखाई जा रही हैं।",
    scanModeLeaf: "🍃 पत्ती रोग स्कैनर",
    scanModeSoil: "🪴 मिट्टी स्वास्थ्य & NPK",
    soilTitle: "मिट्टी स्वास्थ्य और पोषक तत्व रिपोर्ट",
    soilType: "मिट्टी का प्रकार",
    phLevel: "मिट्टी का pH स्तर",
    npkStatus: "NPK पोषक तत्व प्रोफ़ाइल",
    moisture: "मिट्टी की नमी",
    organicCarbon: "जैविक कार्बन सामग्री",
    suitableCrops: "अनुशंसित फसलें",
    soilAmendments: "उर्वरक और मिट्टी सुधारक",
    healthScore: "मिट्टी स्वास्थ्य स्कोर",
    diagnosisActionableTitle: "तत्काल आवश्यक कृषि कार्य",
    waterRiskTitle: "जलभराव और कवक रोग जोखिम चेतावनी",
    farmerActionPlanTitle: "7-दिवसीय किसान कार्य योजना (चेकलिस्ट)",
    scanAgain: "दूसरा स्कैन करें",
    askAiAssistant: "AI फसल सहायक से पूछें",
    askAiModalTitle: "AI कृषि सहायक और वॉइस चैट",
    voiceInputTooltip: "अपनी भाषा में प्रश्न बोलें",
    speakAnswer: "उत्तर सुनें",
    farmDashboard: "फार्म एक्जीक्यूटिव डैशबोर्ड",
    farmerProfile: "किसान प्रोफ़ाइल और खेत कार्ड",
  }
};
