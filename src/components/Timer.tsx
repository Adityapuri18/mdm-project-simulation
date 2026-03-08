import { Clock } from 'lucide-react';

interface TimerProps {
  timeRemaining: number;
}

function Timer({ timeRemaining }: TimerProps) {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div className="flex items-center justify-center">
        <Clock className="w-8 h-8 text-white animate-spin" />
      </div>
      <p className="text-sm text-white opacity-90 font-semibold">Estimated Delivery</p>
      <p className="text-5xl font-bold text-white font-mono drop-shadow-lg">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </p>
      <p className="text-xs text-white opacity-80">mins : secs</p>
    </div>
  );
}

export default Timer;
