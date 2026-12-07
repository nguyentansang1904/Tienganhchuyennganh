// Đọc to (Text-to-Speech) và nhận dạng giọng nói (Speech-to-Text) bằng Web Speech API của trình duyệt.
import { useCallback, useEffect, useRef, useState } from 'react';

export const ttsSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

function pickVoice(lang: string) {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === lang && /Google|Microsoft|Natural/i.test(v.name)) ??
    voices.find((v) => v.lang === lang) ??
    voices.find((v) => v.lang.startsWith(lang.slice(0, 2)))
  );
}

export function speak(text: string, opts: { lang?: string; rate?: number; onEnd?: () => void } = {}) {
  if (!ttsSupported()) return;
  const lang = opts.lang ?? 'en-US';
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = opts.rate ?? 0.95;
  const voice = pickVoice(lang);
  if (voice) u.voice = voice;
  u.onend = () => opts.onEnd?.();
  u.onerror = () => opts.onEnd?.();
  window.speechSynthesis.speak(u);
}

export const stopSpeaking = () => ttsSupported() && window.speechSynthesis.cancel();

/** Hook trạng thái đang đọc cho một nút "Nghe". */
export function useSpeaker() {
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => () => void stopSpeaking(), []);
  const toggle = useCallback(
    (text: string, rate?: number) => {
      if (speaking) {
        stopSpeaking();
        setSpeaking(false);
        return;
      }
      setSpeaking(true);
      speak(text, { rate, onEnd: () => setSpeaking(false) });
    },
    [speaking],
  );
  return { speaking, toggle, supported: ttsSupported() };
}

// ---------- Nhận dạng giọng nói ----------
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRecognition = any;

const getRecognitionCtor = (): AnyRecognition | undefined =>
  typeof window === 'undefined'
    ? undefined
    : // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition;

export function useSpeechRecognition(lang = 'en-US') {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interim, setInterim] = useState('');
  const [error, setError] = useState<string | null>(null);
  const recRef = useRef<AnyRecognition>(null);
  const supported = !!getRecognitionCtor();

  const stop = useCallback(() => {
    recRef.current?.stop();
    setListening(false);
  }, []);

  const start = useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;
    setError(null);
    const rec = new Ctor();
    rec.lang = lang;
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e: AnyRecognition) => {
      let finalText = '';
      let interimText = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript + ' ';
        else interimText += r[0].transcript;
      }
      if (finalText) setTranscript((t) => (t + ' ' + finalText).trim());
      setInterim(interimText);
    };
    rec.onerror = (e: AnyRecognition) => {
      setError(e.error === 'not-allowed' ? 'Trình duyệt chưa cho phép dùng micro.' : `Lỗi nhận dạng: ${e.error}`);
      setListening(false);
    };
    rec.onend = () => {
      setListening(false);
      setInterim('');
    };
    recRef.current = rec;
    rec.start();
    setListening(true);
  }, [lang]);

  useEffect(() => () => recRef.current?.abort?.(), []);

  return { supported, listening, transcript, interim, error, start, stop, setTranscript };
}
