"use client";

import { useEffect, useState } from "react";

interface CountdownProps {
  end: Date | null;
}

function format(ms: number) {
  if (ms <= 0) return "00:00:00";
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600)
    .toString()
    .padStart(2, "0");
  const m = Math.floor((totalSeconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export default function Countdown({ end }: CountdownProps) {
  const [left, setLeft] = useState(() =>
    end ? end.getTime() - Date.now() : 0
  );

  useEffect(() => {
    if (!end) return;
    const id = setInterval(() => {
      setLeft(end.getTime() - Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [end]);

  if (!end) return null;

  if (left <= 0) {
    return (
      <p className="text-green-600 font-medium">
        维护已结束，页面将很快恢复正常。
      </p>
    );
  }

  return (
    <p className="text-sm text-gray-500 dark:text-gray-400">
      距离维护结束还有{" "}
      <span className="font-mono font-semibold">{format(left)}</span>
    </p>
  );
}
