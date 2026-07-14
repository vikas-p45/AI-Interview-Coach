// Thin wrapper around the Web Speech API (Speech Recognition + Speech Synthesis)

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

export const isSpeechRecognitionSupported = () => !!SpeechRecognition;
export const isSpeechSynthesisSupported = () => "speechSynthesis" in window;

export const speak = (text, onEnd) => {
  if (!isSpeechSynthesisSupported()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1;
  utterance.pitch = 1;
  if (onEnd) utterance.onend = onEnd;
  window.speechSynthesis.speak(utterance);
};

export const stopSpeaking = () => {
  if (isSpeechSynthesisSupported()) window.speechSynthesis.cancel();
};

// Creates a recognizer instance with callbacks. Caller controls start()/stop().
export const createRecognizer = ({ onResult, onEnd, onError }) => {
  if (!isSpeechRecognitionSupported()) return null;
  const recognizer = new SpeechRecognition();
  recognizer.continuous = true;
  recognizer.interimResults = true;
  recognizer.lang = "en-US";

  recognizer.onresult = (event) => {
    let finalTranscript = "";
    let interimTranscript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalTranscript += transcript;
      else interimTranscript += transcript;
    }
    onResult?.({ finalTranscript, interimTranscript });
  };
  recognizer.onerror = (e) => onError?.(e);
  recognizer.onend = () => onEnd?.();

  return recognizer;
};
