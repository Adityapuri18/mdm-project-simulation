import { CheckCircle2, Circle, Package, Truck, MapPin } from 'lucide-react';

type OrderStatus = 'idle' | 'placed' | 'processing' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered';

interface StatusTimelineProps {
  currentStatus: OrderStatus;
  statusStages: OrderStatus[];
  statusLabels: Record<OrderStatus, string>;
}

function StatusTimeline({ currentStatus, statusStages, statusLabels }: StatusTimelineProps) {
  const statusIcons: Record<string, React.ReactNode> = {
    placed: <Package className="w-5 h-5" />,
    processing: <Package className="w-5 h-5" />,
    packed: <Package className="w-5 h-5" />,
    shipped: <Truck className="w-5 h-5" />,
    'out-for-delivery': <Truck className="w-5 h-5" />,
    delivered: <MapPin className="w-5 h-5" />
  };

  const getStatusState = (status: OrderStatus) => {
    if (currentStatus === 'idle') return 'pending';

    const currentIndex = statusStages.indexOf(currentStatus);
    const statusIndex = statusStages.indexOf(status);

    if (statusIndex < currentIndex) return 'completed';
    if (statusIndex === currentIndex) return 'active';
    return 'pending';
  };

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Order Status Timeline</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {statusStages.map((status) => {
          const state = getStatusState(status);

          return (
            <div key={status} className="flex flex-col items-center">
              <div
                className={`
                  flex items-center justify-center w-14 h-14 rounded-full border-3 transition-all duration-500 mb-2 shadow-lg
                  ${state === 'completed' ? 'bg-emerald-500 border-emerald-600 text-white scale-110' : ''}
                  ${state === 'active' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 border-blue-600 text-white scale-110 animate-pulse' : ''}
                  ${state === 'pending' ? 'bg-gray-300 border-gray-400 text-gray-500' : ''}
                `}
              >
                {state === 'completed' ? (
                  <CheckCircle2 className="w-7 h-7" />
                ) : state === 'active' ? (
                  statusIcons[status]
                ) : (
                  <Circle className="w-7 h-7" />
                )}
              </div>

              <p
                className={`
                  text-xs font-bold text-center line-clamp-2 transition-all duration-300
                  ${state === 'completed' ? 'text-emerald-600' : ''}
                  ${state === 'active' ? 'text-blue-600' : ''}
                  ${state === 'pending' ? 'text-gray-400' : ''}
                `}
              >
                {statusLabels[status]}
              </p>
              <p className="text-xs text-gray-500 mt-1 font-semibold">
                {state === 'completed' && '✓'}
                {state === 'active' && '◆'}
                {state === 'pending' && '-'}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StatusTimeline;
