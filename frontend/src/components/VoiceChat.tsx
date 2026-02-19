import { useState, useRef, useCallback, useEffect } from "react";
import { Mic, MicOff, X, Volume2, ChevronDown, MessageCircle } from "lucide-react";

const LANGUAGES = [
  { code: "en-IN", label: "English", native: "English" },
  { code: "hi-IN", label: "Hindi", native: "हिन्दी" },
  { code: "bn-IN", label: "Bengali", native: "বাংলা" },
  { code: "ta-IN", label: "Tamil", native: "தமிழ்" },
  { code: "te-IN", label: "Telugu", native: "తెలుగు" },
  { code: "kn-IN", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ml-IN", label: "Malayalam", native: "മലയാളം" },
  { code: "mr-IN", label: "Marathi", native: "मराठी" },
  { code: "gu-IN", label: "Gujarati", native: "ગુજરાતી" },
  { code: "pa-IN", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "or-IN", label: "Odia", native: "ଓଡ଼ିଆ" },
  { code: "ur-IN", label: "Urdu", native: "اردو" },
];

// Simple farm-context AI responses keyed to common keywords
const FARM_RESPONSES: Record<string, Record<string, string>> = {
  "en-IN": {
    default: "Namaste! I'm your KrishiMitra assistant. Ask me about crop diseases, weather, soil, or yield predictions.",
    disease: "Based on your field data, there's a moderate risk of fungal infection. Apply Propiconazole 0.1% spray and ensure proper drainage.",
    weather: "Forecast shows rain in 48 hours. Hold off on pesticide application and check soil moisture levels today.",
    soil: "Your soil pH is 6.8 — ideal for wheat. Consider adding potassium-rich fertilizer before the next growth stage.",
    yield: "Current growth trajectory suggests 82% yield efficiency. Maintain irrigation at 60% nominal and monitor for pests.",
    water: "Soil moisture is at 67% — within the optimal range. Reduce irrigation slightly to prevent waterlogging.",
    fertilizer: "Apply NPK 20:20:20 at 2kg per acre before the next watering cycle. Avoid over-fertilizing at this growth stage.",
    pest: "No major pest alerts currently. Set up pheromone traps as a precaution, especially near field borders.",
  },
  "hi-IN": {
    default: "नमस्ते! मैं आपका कृषिमित्र सहायक हूं। फसल रोग, मौसम, मिट्टी या उपज के बारे में पूछें।",
    disease: "आपके खेत के डेटा के आधार पर, फफूंद संक्रमण का मध्यम जोखिम है। प्रोपिकोनाज़ोल 0.1% स्प्रे करें।",
    weather: "48 घंटों में बारिश का पूर्वानुमान है। कीटनाशक छिड़काव रोकें और आज मिट्टी की नमी जांचें।",
    soil: "आपकी मिट्टी का pH 6.8 है — गेहूं के लिए आदर्श। अगले विकास चरण से पहले पोटेशियम युक्त खाद डालें।",
    yield: "वर्तमान विकास से 82% उपज दक्षता का अनुमान है। सिंचाई 60% पर बनाए रखें।",
    water: "मिट्टी की नमी 67% है — इष्टतम सीमा में। जलभराव रोकने के लिए सिंचाई थोड़ी कम करें।",
    fertilizer: "अगली सिंचाई से पहले प्रति एकड़ 2 किलो NPK 20:20:20 डालें।",
    pest: "अभी कोई बड़ा कीट अलर्ट नहीं है। खेत की सीमाओं के पास फेरोमोन ट्रैप लगाएं।",
  },
  "ta-IN": {
    default: "வணக்கம்! நான் உங்கள் கிருஷிமித்ரா உதவியாளர். பயிர் நோய், தட்பவெப்பநிலை, மண் அல்லது மகசூல் பற்றி கேளுங்கள்.",
    disease: "உங்கள் வயல் தரவின் படி, பூஞ்சை நோய் அபாயம் உள்ளது. புரோபிகோனசோல் 0.1% தெளிக்கவும்.",
    weather: "48 மணி நேரத்தில் மழை வரும். பூச்சிக்கொல்லி தெளிக்காதீர்கள்.",
    soil: "உங்கள் மண் pH 6.8 — கோதுமைக்கு சிறந்தது. பொட்டாசியம் உரம் இடுங்கள்.",
    yield: "தற்போதைய வளர்ச்சி 82% மகசூல் திறனை காட்டுகிறது.",
    water: "மண் ஈரப்பதம் 67% — சிறந்த அளவில் உள்ளது.",
    fertilizer: "அடுத்த நீர்ப்பாசனத்திற்கு முன் ஏக்கருக்கு 2 கிலோ NPK 20:20:20 இடுங்கள்.",
    pest: "பூச்சி எச்சரிக்கை இல்லை. ஃபெரோமோன் பொறிகள் வைக்கவும்.",
  },
};

// Fallback to English responses if language not found
function getResponse(langCode: string, transcript: string): string {
  const lang = FARM_RESPONSES[langCode] || FARM_RESPONSES["en-IN"];
  const text = transcript.toLowerCase();
  if (text.includes("disease") || text.includes("infection") || text.includes("रोग") || text.includes("நோய்")) return lang.disease || FARM_RESPONSES["en-IN"].disease;
  if (text.includes("weather") || text.includes("rain") || text.includes("मौसम") || text.includes("மழை")) return lang.weather || FARM_RESPONSES["en-IN"].weather;
  if (text.includes("soil") || text.includes("ph") || text.includes("मिट्टी") || text.includes("மண்")) return lang.soil || FARM_RESPONSES["en-IN"].soil;
  if (text.includes("yield") || text.includes("harvest") || text.includes("उपज") || text.includes("மகசூல்")) return lang.yield || FARM_RESPONSES["en-IN"].yield;
  if (text.includes("water") || text.includes("irrigation") || text.includes("पानी") || text.includes("நீர்")) return lang.water || FARM_RESPONSES["en-IN"].water;
  if (text.includes("fertilizer") || text.includes("npk") || text.includes("खाद") || text.includes("உரம்")) return lang.fertilizer || FARM_RESPONSES["en-IN"].fertilizer;
  if (text.includes("pest") || text.includes("insect") || text.includes("कीट") || text.includes("பூச்சி")) return lang.pest || FARM_RESPONSES["en-IN"].pest;
  return lang.default || FARM_RESPONSES["en-IN"].default;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

const VoiceChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [supported, setSupported] = useState(true);

  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
    }
    synthRef.current = window.speechSynthesis;
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Welcome message when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeLang = FARM_RESPONSES[selectedLang.code] || FARM_RESPONSES["en-IN"];
      addMessage("assistant", welcomeLang.default || FARM_RESPONSES["en-IN"].default);
    }
  }, [isOpen]);

  const addMessage = (role: "user" | "assistant", text: string) => {
    setMessages((prev) => [...prev, { id: Date.now().toString(), role, text, timestamp: new Date() }]);
  };

  const speak = useCallback((text: string) => {
    if (!synthRef.current) return;
    synthRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLang.code;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    synthRef.current.speak(utterance);
  }, [selectedLang.code]);

  const startListening = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    if (synthRef.current) synthRef.current.cancel();

    const recognition = new SpeechRecognition();
    recognition.lang = selectedLang.code;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    recognition.onstart = () => {
      setIsListening(true);
      setLiveTranscript("");
    };

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((r: any) => r[0].transcript)
        .join("");
      setLiveTranscript(transcript);

      if (event.results[event.results.length - 1].isFinal) {
        setLiveTranscript("");
        addMessage("user", transcript);
        const reply = getResponse(selectedLang.code, transcript);
        setTimeout(() => {
          addMessage("assistant", reply);
          speak(reply);
        }, 400);
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
      setLiveTranscript("");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [selectedLang.code, speak]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
    setLiveTranscript("");
  }, []);

  const handleClose = () => {
    stopListening();
    synthRef.current?.cancel();
    setIsSpeaking(false);
    setIsOpen(false);
    setShowLangPicker(false);
  };

  const handleLangSelect = (lang: typeof LANGUAGES[0]) => {
    setSelectedLang(lang);
    setShowLangPicker(false);
    setMessages([]);
    stopListening();
    synthRef.current?.cancel();
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="voice-fab absolute bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full transition-all active:scale-90"
          style={{
            background: 'linear-gradient(135deg, hsl(82, 75%, 45%), hsl(100, 65%, 38%))',
            boxShadow: '0 4px 20px hsla(82, 75%, 55%, 0.45), 0 0 0 1px hsla(82, 75%, 55%, 0.2)',
          }}
          aria-label="Open voice assistant"
        >
          <MessageCircle size={22} style={{ color: 'hsl(148, 30%, 5%)' }} />
          {/* Pulse ring */}
          <span
            className="absolute inset-0 rounded-full animate-ping"
            style={{ background: 'hsla(82, 75%, 55%, 0.25)' }}
          />
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div
          className="absolute inset-0 z-50 flex flex-col"
          style={{
            background: 'hsla(148, 30%, 4%, 0.97)',
            backdropFilter: 'blur(30px)',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-5 py-4 flex-shrink-0"
            style={{ borderBottom: '1px solid hsla(120, 20%, 100%, 0.07)' }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-full"
                style={{ background: 'hsla(82, 75%, 55%, 0.15)', border: '1px solid hsla(82, 75%, 55%, 0.3)' }}
              >
                <Volume2 size={16} style={{ color: 'hsl(82, 75%, 55%)' }} />
              </div>
              <div>
                <p className="text-sm font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>KrishiMitra Voice</p>
                <p className="text-[10px]" style={{ color: 'hsl(120, 8%, 48%)' }}>AI Farm Assistant</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Language Picker */}
              <div className="relative">
                <button
                  onClick={() => setShowLangPicker(!showLangPicker)}
                  className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition-all"
                  style={{
                    background: 'hsla(82, 75%, 55%, 0.12)',
                    border: '1px solid hsla(82, 75%, 55%, 0.25)',
                    color: 'hsl(82, 75%, 65%)',
                  }}
                >
                  {selectedLang.native}
                  <ChevronDown size={11} />
                </button>

                {showLangPicker && (
                  <div
                    className="absolute right-0 top-9 z-50 w-44 rounded-2xl overflow-hidden py-1 no-scrollbar"
                    style={{
                      background: 'hsl(148, 25%, 9%)',
                      border: '1px solid hsla(120, 20%, 100%, 0.1)',
                      maxHeight: 260,
                      overflowY: 'auto',
                      boxShadow: '0 16px 40px hsla(0,0%,0%,0.5)',
                    }}
                  >
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLangSelect(lang)}
                        className="w-full px-4 py-2.5 text-left flex items-center justify-between transition-all"
                        style={{
                          background: selectedLang.code === lang.code ? 'hsla(82, 75%, 55%, 0.12)' : 'transparent',
                          color: selectedLang.code === lang.code ? 'hsl(82, 75%, 60%)' : 'hsl(120, 10%, 70%)',
                        }}
                      >
                        <span className="text-[11px] font-medium">{lang.native}</span>
                        <span className="text-[9px]" style={{ color: 'hsl(120, 8%, 45%)' }}>{lang.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={handleClose}
                className="flex h-8 w-8 items-center justify-center rounded-xl transition-all"
                style={{ background: 'hsla(0, 65%, 55%, 0.12)', border: '1px solid hsla(0, 65%, 55%, 0.2)' }}
              >
                <X size={14} style={{ color: 'hsl(0, 65%, 65%)' }} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-3">
            {!supported && (
              <div className="rounded-2xl p-4 text-center" style={{ background: 'hsla(43, 90%, 60%, 0.1)', border: '1px solid hsla(43, 90%, 60%, 0.2)' }}>
                <p className="text-xs" style={{ color: 'hsl(43, 90%, 70%)' }}>
                  Your browser doesn't support voice input. Try Chrome or Edge on Android/Desktop.
                </p>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div
                    className="mr-2 mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full"
                    style={{ background: 'hsl(82, 75%, 55%)' }}
                  >
                    <div className="h-2 w-2 rounded-full" style={{ background: 'hsl(148, 30%, 5%)' }} />
                  </div>
                )}
                <div
                  className="max-w-[78%] rounded-2xl px-4 py-3"
                  style={
                    msg.role === "user"
                      ? {
                          background: 'hsla(82, 75%, 55%, 0.15)',
                          border: '1px solid hsla(82, 75%, 55%, 0.25)',
                          borderBottomRightRadius: 4,
                        }
                      : {
                          background: 'hsla(148, 20%, 14%, 0.8)',
                          border: '1px solid hsla(120, 20%, 100%, 0.07)',
                          borderBottomLeftRadius: 4,
                        }
                  }
                >
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: msg.role === "user" ? 'hsl(82, 75%, 75%)' : 'hsl(120, 12%, 82%)' }}
                  >
                    {msg.text}
                  </p>
                  <p className="mt-1 text-[9px]" style={{ color: 'hsl(120, 8%, 38%)' }}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {/* Live transcript bubble */}
            {liveTranscript && (
              <div className="flex justify-end">
                <div
                  className="max-w-[78%] rounded-2xl px-4 py-3"
                  style={{
                    background: 'hsla(82, 75%, 55%, 0.08)',
                    border: '1px dashed hsla(82, 75%, 55%, 0.3)',
                    borderBottomRightRadius: 4,
                  }}
                >
                  <p className="text-xs leading-relaxed italic" style={{ color: 'hsl(82, 75%, 60%)' }}>
                    {liveTranscript}…
                  </p>
                </div>
              </div>
            )}

            {/* Speaking indicator */}
            {isSpeaking && (
              <div className="flex justify-start">
                <div
                  className="mr-2 mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full"
                  style={{ background: 'hsl(82, 75%, 55%)' }}
                >
                  <div className="h-2 w-2 rounded-full animate-pulse" style={{ background: 'hsl(148, 30%, 5%)' }} />
                </div>
                <div
                  className="rounded-2xl px-4 py-3 flex items-center gap-1.5"
                  style={{ background: 'hsla(148, 20%, 14%, 0.8)', border: '1px solid hsla(120, 20%, 100%, 0.07)', borderBottomLeftRadius: 4 }}
                >
                  {[0, 0.15, 0.3].map((delay, i) => (
                    <div
                      key={i}
                      className="h-3 w-1 rounded-full animate-bounce"
                      style={{ background: 'hsl(82, 75%, 55%)', animationDelay: `${delay}s` }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Mic Button */}
          <div
            className="flex flex-col items-center gap-3 px-5 py-6 flex-shrink-0"
            style={{ borderTop: '1px solid hsla(120, 20%, 100%, 0.07)' }}
          >
            <p className="text-[10px] uppercase tracking-widest" style={{ color: 'hsl(120, 8%, 42%)' }}>
              {isListening ? "Listening…" : isSpeaking ? "Speaking…" : `Tap to speak in ${selectedLang.native}`}
            </p>
            <button
              onMouseDown={startListening}
              onTouchStart={startListening}
              onMouseUp={stopListening}
              onTouchEnd={stopListening}
              onClick={isListening ? stopListening : startListening}
              disabled={!supported}
              className="relative flex h-20 w-20 items-center justify-center rounded-full transition-all active:scale-90 disabled:opacity-40"
              style={{
                background: isListening
                  ? 'linear-gradient(135deg, hsl(0, 75%, 50%), hsl(0, 65%, 45%))'
                  : 'linear-gradient(135deg, hsl(82, 75%, 45%), hsl(100, 65%, 38%))',
                boxShadow: isListening
                  ? '0 4px 24px hsla(0, 75%, 55%, 0.5), 0 0 0 1px hsla(0, 75%, 55%, 0.3)'
                  : '0 4px 24px hsla(82, 75%, 55%, 0.45), 0 0 0 1px hsla(82, 75%, 55%, 0.2)',
              }}
              aria-label={isListening ? "Stop listening" : "Start listening"}
            >
              {isListening ? (
                <MicOff size={28} style={{ color: 'hsl(0, 0%, 98%)' }} />
              ) : (
                <Mic size={28} style={{ color: 'hsl(148, 30%, 5%)' }} />
              )}
              {isListening && (
                <>
                  <span
                    className="absolute inset-0 rounded-full animate-ping"
                    style={{ background: 'hsla(0, 75%, 55%, 0.3)' }}
                  />
                  <span
                    className="absolute -inset-3 rounded-full animate-ping"
                    style={{ background: 'hsla(0, 75%, 55%, 0.15)', animationDelay: '0.3s' }}
                  />
                </>
              )}
            </button>
            <p className="text-[9px]" style={{ color: 'hsl(120, 8%, 35%)' }}>
              Hold or tap · Ask about crops, diseases, weather
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default VoiceChat;
