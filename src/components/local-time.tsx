"use client";

import { useSyncExternalStore } from "react";

const TIME_ZONE = "Asia/Kolkata";

const format = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: TIME_ZONE,
});

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

/** Changes once a minute, so re-renders only happen when the text does. */
const getSnapshot = () => format.format(new Date());
/** The server can't know the visitor's "now"; show a placeholder until hydrated. */
const getServerSnapshot = () => "--:--";

/** Live local time where I am, e.g. "21:42 IST". */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <span className="tabular-nums">
      {time} <span className="text-muted-foreground">IST · UTC+5:30</span>
    </span>
  );
}
