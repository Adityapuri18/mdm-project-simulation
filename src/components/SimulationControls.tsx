import { Play, Pause, RotateCcw } from 'lucide-react';

type OrderStatus = 'idle' | 'placed' | 'processing' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered';

interface SimulationControlsProps {
  orderStatus: OrderStatus;
  isPaused: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

function SimulationControls({ orderStatus, isPaused, onStart, onPause, onReset }: SimulationControlsProps) {
  const isSimulationRunning = orderStatus !== 'idle' && orderStatus !== 'delivered';

  return (
    <div className="flex flex-wrap gap-3 justify-center mt-8">
      {(orderStatus === 'idle' || orderStatus === 'delivered') && (
        <button
          onClick={onStart}
          className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-full hover:from-emerald-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-110 font-bold text-lg"
        >
          <Play className="w-6 h-6 fill-current" />
          Place Order
        </button>
      )}

      {isSimulationRunning && (
        <button
          onClick={onPause}
          className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full hover:from-amber-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-110 font-bold text-lg"
        >
          {isPaused ? (
            <>
              <Play className="w-6 h-6 fill-current" />
              Resume
            </>
          ) : (
            <>
              <Pause className="w-6 h-6 fill-current" />
              Pause
            </>
          )}
        </button>
      )}

      {orderStatus !== 'idle' && (
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-full hover:from-red-600 hover:to-rose-700 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-110 font-bold text-lg"
        >
          <RotateCcw className="w-6 h-6" />
          Reset
        </button>
      )}
    </div>
  );
}

export default SimulationControls;
