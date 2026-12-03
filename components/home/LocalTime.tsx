"use client";

import { useEffect, useState } from "react";

const format = () =>
  new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Porto-Novo",
  }).format(new Date());

/** Current time in Benin. Rendered client-side only to avoid a server/client mismatch. */
export function LocalTime({ label }: { label: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(format());
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums">
      {time ?? "--:--"} <span className="opacity-60">{label}</span>
    </span>
  );
}
