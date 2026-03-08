import { CheckCircle2, Info } from 'lucide-react';

interface ToastNotificationProps {
  message: string;
  status: string;
}

function ToastNotification({ message, status }: ToastNotificationProps) {
  const getBackgroundColor = () => {
    if (status === 'delivered') return 'bg-green-600';
    if (status === 'idle') return 'bg-gray-600';
    return 'bg-blue-600';
  };

  return (
    <div
      className={`
        ${getBackgroundColor()} text-white px-6 py-4 rounded-lg shadow-2xl
        flex items-center gap-3 min-w-[300px] max-w-md
        animate-[slideIn_0.3s_ease-out]
      `}
    >
      {status === 'delivered' ? (
        <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
      ) : (
        <Info className="w-5 h-5 flex-shrink-0" />
      )}
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}

export default ToastNotification;
