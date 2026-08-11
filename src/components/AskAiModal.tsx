import React, { useState, useEffect } from 'react';
import { Language, DiagnosisResult, SoilAnalysisResult } from '../types';
import { translations } from '../data/translations';
import {
  X, Mic, MicOff, Send, Bot, User, Volume2, VolumeX, Sparkles,
  HelpCircle, MessageSquare, CornerDownLeft
} from 'lucide-react';

interface AskAiModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  diagnosis: DiagnosisResult | null;
  soilData: SoilAnalysisResult | null;
  cropName: string;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AskAiModal: React.FC<AskAiModalProps> = ({
  isOpen,
  onClose,
  language,
  diagnosis,
  soilData,
  cropName
}) => {
  const t = translations[language];

  const [inputQuery, setInputQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: language === 'te'
        ? `నమస్తే రైతు సోదరా! నేను మీ AI పంట సహాయకుడిని. ${cropName} పంట ఆరోగ్య నివారణలు, పురుగు మందుల మోతాదు లేదా నేల పోషకాల గురించి మీ ప్రశ్నలను అడగవచ్చు.`
        : language === 'hi'
        ? `नमस्ते किसान भाई! मैं आपका AI फसल सहायक हूँ। ${cropName} फसल के रोगों, दवा की मात्रा और मिट्टी के पोषण के बारे में कोई भी सवाल पूछें।`
        : `Hello farmer! I am your AI Crop Assistant. Ask me anything about ${cropName} disease treatment, dosage, organic remedies, or soil fertilizers.`,
      timestamp: 'Just now'
    }
  ]);

  // Speech Recognition Setup
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputQuery(transcript);
        setIsListening(false);
      };

      rec.onerror = () => {
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      setRecognition(rec);
    }
  }, []);

  // Preset Questions depending on language & active diagnosis
  const getPresetQuestions = () => {
    if (language === 'te') {
      return [
        'ఈ తెగులు నివారణకు ఎంత మోతాదులో మందు చల్లాలి?',
        'వర్షం పడితే మళ్లీ పిచికారీ చేయాలా?',
        'దీనికి ఏవైనా సేంద్రీయ లేదా సహజ నివారణలు ఉన్నాయా?',
        'ఎరువులు ఎప్పుడు వేయడం మంచిది?'
      ];
    } else if (language === 'hi') {
      return [
        'इस बीमारी के इलाज के लिए दवा की कितनी खुराक दें?',
        'क्या बारिश के बाद दोबारा छिड़काव करना होगा?',
        'क्या इसके लिए कोई जैविक या प्राकृतिक उपाय है?',
        'उर्वरक डालने का सबसे सही समय क्या है?'
      ];
    } else {
      return [
        'What is the exact chemical spray dosage per liter?',
        'Is it safe to spray if rain is expected in 4 hours?',
        'What organic home remedies can I use for this crop?',
        'How often should I apply fertilizer to this soil?'
      ];
    }
  };

  const toggleVoiceInput = () => {
    if (!recognition) {
      alert('Speech recognition is not supported on this browser. Please type your query.');
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      const langCode = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-US';
      recognition.lang = langCode;
      recognition.start();
      setIsListening(true);
    }
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');

    // Generate intelligent AI Response based on crop condition
    setTimeout(() => {
      let aiText = '';
      const lowerQ = query.toLowerCase();

      if (lowerQ.includes('dosage') || lowerQ.includes('మోతాదు') || lowerQ.includes('खुराक') || lowerQ.includes('how much')) {
        aiText = language === 'te'
          ? `రైతు గారూ, ${diagnosis ? diagnosis.diseaseName : 'ఈ సమస్య'} నివారణకు ప్రతి లీటరు నీటికి 1.5 నుండి 2 గ్రాముల లీటరు మోతాదులో సిఫార్సు చేసిన పురుగుల మందును ఉదయం 7 నుండి 10 గంటల మధ్య పిచికారీ చేయండి.`
          : language === 'hi'
          ? `किसान भाई, ${diagnosis ? diagnosis.diseaseName : 'इस बीमारी'} के लिए 1.5 से 2 ग्राम प्रति लीटर पानी के हिसाब से सुबह 7 से 10 बजे के बीच छिड़काव करें।`
          : `For ${diagnosis ? diagnosis.diseaseName : 'this condition'}, apply 1.5 - 2g of recommended fungicide per Liter of water. Best time is early morning between 7 AM - 10 AM.`;
      } else if (lowerQ.includes('rain') || lowerQ.includes('వర్షం') || lowerQ.includes('बारिश')) {
        aiText = language === 'te'
          ? `వర్షపాతం అవకాశం 50% కంటే ఎక్కువ ఉన్నప్పుడు పిచికారీ నిలిపివేయండి. మందు చల్లిన 3 గంటలలోపు వర్షం పడితే, వర్షం తగ్గినాక మళ్లీ మోతాదు సగం చేసి కొట్టాలి.`
          : language === 'hi'
          ? `अगर बारिश की संभावना 50% से अधिक है तो छिड़काव न करें। दवा छिड़कने के 3 घंटे के भीतर बारिश होने पर बारिश रुकने के बाद आधी खुराक फिर छिड़कें।`
          : `Do not spray if rain probability exceeds 50%. If it rains within 3 hours of spraying, re-application at half dosage is advised after foliage dries.`;
      } else if (lowerQ.includes('organic') || lowerQ.includes('సేంద్రీయ') || lowerQ.includes('जैविक') || lowerQ.includes('home remedy')) {
        aiText = language === 'te'
          ? `సేంద్రీయ నివారణకు: 5ml నీమ్ ఆయిల్ (వేప నూనె) + 1g సబ్బు పొడి లీటరు నీటిలో కలిపి వారానికి ఒకసారి ఆకులపై చల్లండి. ఇది ఫంగస్ నివారిస్తుంది.`
          : language === 'hi'
          ? `जैविक उपाय के लिए: 5ml नीम का तेल + 1g साबुन पाउडर प्रति लीटर पानी में मिलाकर सप्ताह में एक बार छिड़काव करें।`
          : `For organic management: Spray Neem Oil (5ml/L water) mixed with mild soap solution weekly. Trichoderma bio-fungicide is also effective for root health.`;
      } else {
        aiText = language === 'te'
          ? `${cropName} పంట రక్షణ కోసం: ముందుగా సోకిన ఆకులను ఏరివేయండి. పొలంలో నీరు నిల్వ ఉండకుండా చూసుకోండి మరియు తేమ ఎక్కువగా ఉన్నప్పుడు నైట్రోజన్ ఎరువుల వాడకం తగ్గించండి.`
          : language === 'hi'
          ? `${cropName} फसल की सुरक्षा के लिए: संक्रमित पत्तियों को हटा दें। खेत में पानी जमा न होने दें और अधिक नमी के समय नाइट्रोजन का अत्यधिक उपयोग न करें।`
          : `For ${cropName} crop health: Remove heavily infected plant matter. Ensure field drainage to prevent waterlogging and avoid excessive nitrogen application during humid weather.`;
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);

      // Speak automatically if audio enabled
      speakText(aiText);
    }, 600);
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-US';
    utterance.rate = 0.95;

    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-emerald-300 overflow-hidden flex flex-col h-[85vh] sm:h-[80vh]">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#1B3B2B] to-[#244A37] text-white p-4 flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-white flex items-center gap-1.5">
                <span>{t.askAiModalTitle || "AI Farming Assistant & Voice Helper"}</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              </h3>
              <p className="text-xs text-emerald-200">
                Supports English, Telugu (తెలుగు) & Hindi (हिंदी)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isPlayingAudio && (
              <button
                type="button"
                onClick={stopAudio}
                className="p-1.5 rounded-lg bg-red-500/30 text-red-200 border border-red-400/40 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <VolumeX className="w-4 h-4" /> Stop
              </button>
            )}
            <button
              type="button"
              onClick={() => { stopAudio(); onClose(); }}
              className="p-1.5 rounded-lg hover:bg-emerald-800 text-emerald-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Presets Bar */}
        <div className="bg-[#DDF0E1] p-3 border-b border-emerald-200/80 space-y-1.5">
          <span className="text-[11px] font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-green-primary" /> Popular Farmer Questions:
          </span>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
            {getPresetQuestions().map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(q)}
                className="shrink-0 px-3 py-1 rounded-full bg-white hover:bg-emerald-100 text-emerald-950 text-xs font-bold border border-emerald-300 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'ai' && (
                <div className="w-7 h-7 rounded-lg bg-emerald-800 text-white flex items-center justify-center shrink-0 text-xs mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[85%] sm:max-w-[75%] p-3.5 rounded-2xl text-xs sm:text-sm font-medium space-y-1.5 shadow-2xs ${
                msg.sender === 'user'
                  ? 'bg-green-primary text-white rounded-tr-none'
                  : 'bg-white text-gray-900 border border-emerald-200 rounded-tl-none'
              }`}>
                <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                <div className="flex items-center justify-between gap-2 text-[10px] opacity-80 pt-1">
                  <span>{msg.timestamp}</span>
                  {msg.sender === 'ai' && (
                    <button
                      type="button"
                      onClick={() => speakText(msg.text)}
                      className="hover:underline flex items-center gap-0.5 text-emerald-800 font-bold cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" /> Listen
                    </button>
                  )}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-emerald-200 text-emerald-950 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-3 bg-white border-t border-emerald-200/80 flex items-center gap-2">
          {/* Microphone Button for Local Voice Input */}
          <button
            type="button"
            onClick={toggleVoiceInput}
            title={t.voiceInputTooltip || "Speak your question in local language"}
            className={`p-2.5 rounded-xl transition-all cursor-pointer border ${
              isListening
                ? 'bg-red-500 text-white animate-pulse border-red-600'
                : 'bg-amber-100 hover:bg-amber-200 text-amber-950 border-amber-300'
            }`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={
              isListening
                ? "Listening... speak now..."
                : language === 'te'
                ? "మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి లేదా మైక్ నొక్కండి..."
                : language === 'hi'
                ? "अपना प्रश्न यहाँ टाइप करें या माइक दबाएं..."
                : "Type your query or click mic to speak..."
            }
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-emerald-300 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-green-primary bg-slate-50/50"
          />

          <button
            type="button"
            onClick={() => handleSend()}
            disabled={!inputQuery.trim()}
            className="px-4 py-2.5 rounded-xl bg-green-primary hover:bg-emerald-800 disabled:opacity-50 text-white font-bold text-xs sm:text-sm transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
