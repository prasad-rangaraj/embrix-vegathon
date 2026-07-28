import { useEffect, useRef, useState } from 'react';

function getTimeLeft() {
  const target = new Date('2026-09-11T18:00:00+05:30').getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = n => String(n).padStart(2, '0');

  return (
    <div className="countdown-bar">
      <div className="countdown-label">⏱ Event starts in</div>
      <div className="countdown-grid">
        <div className="countdown-item">
          <div className="countdown-number">{pad(time.days)}</div>
          <div className="countdown-unit">Days</div>
        </div>
        <div className="countdown-sep">:</div>
        <div className="countdown-item">
          <div className="countdown-number">{pad(time.hours)}</div>
          <div className="countdown-unit">Hours</div>
        </div>
        <div className="countdown-sep">:</div>
        <div className="countdown-item">
          <div className="countdown-number">{pad(time.minutes)}</div>
          <div className="countdown-unit">Mins</div>
        </div>
        <div className="countdown-sep">:</div>
        <div className="countdown-item">
          <div className="countdown-number">{pad(time.seconds)}</div>
          <div className="countdown-unit">Secs</div>
        </div>
      </div>
    </div>
  );
}
