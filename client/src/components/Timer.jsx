import { useEffect, useState } from "react";

export default function Timer({ initialSeconds = 30, onTimeUp }) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds === 0) {
      onTimeUp();
      return;
    }
    const interval = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [seconds, onTimeUp]);

  return (
    <div className={`text-lg font-bold ${seconds <= 5 ? "text-red-600" : ""}`}>
      ⏱ {seconds}s
    </div>
  );
}
