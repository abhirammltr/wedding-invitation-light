import { useEffect, useRef, useState } from "react";

export interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeCountdown(targetISO: string): CountdownValue {
  const diff = new Date(targetISO).getTime() - Date.now();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

export function useCountdown(targetISO: string): CountdownValue {
  const [value, setValue] = useState<CountdownValue>(() => computeCountdown(targetISO));
  const intervalRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      setValue(computeCountdown(targetISO));
    }, 1000);

    return () => window.clearInterval(intervalRef.current);
  }, [targetISO]);

  return value;
}
