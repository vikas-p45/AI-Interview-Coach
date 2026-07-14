import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { Mic, MicOff, Volume2, ArrowRight } from "lucide-react";
import api from "../services/api.js";
import Waveform from "../components/Waveform.jsx";
import {
  speak,
  stopSpeaking,
  createRecognizer,
  isSpeechRecognitionSupported,
} from "../services/speech.js";

const AIInterview = () => {
  const { id: interviewId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState(location.state?.questions || []);
  const [voiceMode] = useState(location.state?.voiceMode ?? true);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");
  const [listening, setListening] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const recognizerRef = useRef(null);

  useEffect(() => {
    if (questions.length === 0) {
      api.get(`/interview/${interviewId}/questions`).then(({ data }) => setQuestions(data));
    }
  }, [interviewId]);

  useEffect(() => {
    if (questions.length > 0 && voiceMode) {
      speak(questions[current]?.text);
    }
    return () => stopSpeaking();
  }, [current, questions, voiceMode]);

  const toggleListening = () => {
    if (listening) {
      recognizerRef.current?.stop();
      setListening(false);
      return;
    }
    const recognizer = createRecognizer({
      onResult: ({ finalTranscript }) => {
        if (finalTranscript) setAnswer((prev) => (prev ? prev + " " : "") + finalTranscript);
      },
      onEnd: () => setListening(false),
      onError: () => setListening(false),
    });
    if (!recognizer) return;
    recognizerRef.current = recognizer;
    recognizer.start();
    setListening(true);
  };

  const goNext = async () => {
    setSubmitting(true);
    try {
      await api.post("/interview/submit/answer", { questionId: questions[current]._id, answer });
    } catch (e) {
      // non-fatal, continue
    } finally {
      setSubmitting(false);
    }

    setAnswer("");
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
    } else {
      setFinishing(true);
      try {
        await api.post(`/interview/${interviewId}/complete`);
        navigate(`/result/${interviewId}`);
      } catch (e) {
        setFinishing(false);
      }
    }
  };

  if (questions.length === 0) {
    return <div className="max-w-2xl mx-auto px-6 py-24 text-center text-slate-400">Loading your questions...</div>;
  }

  const q = questions[current];

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs uppercase tracking-widest text-accent font-semibold">
          Question {current + 1} of {questions.length}
        </span>
        <span className="text-xs bg-white/5 px-3 py-1 rounded-full text-slate-300">{q.type} · {q.difficulty}</span>
      </div>

      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-8">
        <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${((current) / questions.length) * 100}%` }} />
      </div>

      <div className="card p-8 mb-6">
        <div className="flex items-start gap-3 mb-2">
          <Volume2 size={18} className="text-accent mt-1 shrink-0" />
          <p className="font-display text-xl font-medium leading-snug">{q.text}</p>
        </div>
      </div>

      {voiceMode && isSpeechRecognitionSupported() ? (
        <div className="card p-8 flex flex-col items-center gap-6 mb-6">
          <Waveform active={listening} />
          <button
            onClick={toggleListening}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${listening ? "bg-rose-500" : "bg-accent"}`}
          >
            {listening ? <MicOff size={24} /> : <Mic size={24} />}
          </button>
          <p className="text-slate-400 text-sm">{listening ? "Listening... tap to stop" : "Tap the mic to answer"}</p>
          <textarea
            className="input-field min-h-[100px]"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Your transcribed answer will appear here — you can edit it before continuing."
          />
        </div>
      ) : (
        <div className="card p-8 mb-6">
          <textarea
            autoFocus
            className="input-field min-h-[160px]"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer here..."
          />
        </div>
      )}

      <button onClick={goNext} disabled={submitting || finishing || !answer.trim()} className="btn-primary w-full flex items-center justify-center gap-2">
        {finishing ? "Generating your feedback..." : current + 1 === questions.length ? "Finish interview" : "Next question"}
        {!finishing && <ArrowRight size={16} />}
      </button>
    </div>
  );
};

export default AIInterview;
