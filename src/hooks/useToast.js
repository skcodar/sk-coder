import { useEffect, useRef, useState } from 'react';

const TOAST_DURATION_MS = 2200;

export default function useToast() {
  const [message, setMessage] = useState('');
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function notify(nextMessage) {
    setMessage(nextMessage);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setMessage(''), TOAST_DURATION_MS);
  }

  return { message, notify };
}
