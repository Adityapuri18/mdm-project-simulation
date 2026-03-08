import { useState, useEffect, useCallback } from 'react';
import ProgressBar from './components/ProgressBar';
import StatusTimeline from './components/StatusTimeline';
import DeliveryTruck from './components/DeliveryTruck';
import Timer from './components/Timer';
import SimulationControls from './components/SimulationControls';
import ToastNotification from './components/ToastNotification';
import { Package } from 'lucide-react';

type OrderStatus = 'idle' | 'placed' | 'processing' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered';

interface Toast {
  id: number;
  message: string;
  status: string;
}

function App() {
  const [orderStatus, setOrderStatus] = useState<OrderStatus>('idle');
  const [progress, setProgress] = useState<number>(0);
  const [truckPosition, setTruckPosition] = useState<number>(0);
  const [timeRemaining, setTimeRemaining] = useState<number>(18);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const statusStages: OrderStatus[] = ['placed', 'processing', 'packed', 'shipped', 'out-for-delivery', 'delivered'];

  const statusLabels: Record<OrderStatus, string> = {
    idle: 'Ready to Order',
    placed: 'Order Placed',
    processing: 'Processing',
    packed: 'Packed',
    shipped: 'Shipped',
    'out-for-delivery': 'Out for Delivery',
    delivered: 'Delivered'
  };

  const showToast = useCallback((message: string, status: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, status }]);

    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 3000);
  }, []);

  const startSimulation = () => {
    if (orderStatus === 'idle' || orderStatus === 'delivered') {
      setOrderStatus('placed');
      setProgress(0);
      setTruckPosition(0);
      setTimeRemaining(18);
      setIsPaused(false);
      showToast('Order placed successfully!', 'placed');
    }
  };

  const pauseSimulation = () => {
    setIsPaused(prev => !prev);
    showToast(isPaused ? 'Simulation resumed' : 'Simulation paused', orderStatus);
  };

  const resetSimulation = () => {
    setOrderStatus('idle');
    setProgress(0);
    setTruckPosition(0);
    setTimeRemaining(18);
    setIsPaused(false);
    setToasts([]);
    showToast('Simulation reset', 'idle');
  };

  useEffect(() => {
    if (orderStatus === 'idle' || orderStatus === 'delivered' || isPaused) {
      return;
    }

    const currentStageIndex = statusStages.indexOf(orderStatus);

    const statusInterval = setInterval(() => {
      if (currentStageIndex < statusStages.length - 1) {
        const nextStatus = statusStages[currentStageIndex + 1];
        setOrderStatus(nextStatus);
        showToast(`Status updated: ${statusLabels[nextStatus]}`, nextStatus);
      }
    }, 3000);

    return () => clearInterval(statusInterval);
  }, [orderStatus, isPaused, statusStages, showToast, statusLabels]);

  useEffect(() => {
    if (orderStatus === 'idle' || orderStatus === 'delivered' || isPaused) {
      return;
    }

    const timerInterval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev > 0) return prev - 1;
        return 0;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [orderStatus, isPaused]);

  useEffect(() => {
    const currentStageIndex = statusStages.indexOf(orderStatus);

    if (currentStageIndex !== -1) {
      const newProgress = ((currentStageIndex + 1) / statusStages.length) * 100;
      setProgress(newProgress);

      const newTruckPosition = ((currentStageIndex + 1) / statusStages.length) * 100;
      setTruckPosition(newTruckPosition);
    } else {
      setProgress(0);
      setTruckPosition(0);
    }
  }, [orderStatus, statusStages]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-800 to-teal-700 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-white rounded-full mr-4">
              <Package className="w-8 h-8 text-indigo-600" />
            </div>
            <h1 className="text-5xl font-bold text-white drop-shadow-lg">E-Commerce Delivery</h1>
          </div>
          <p className="text-xl text-blue-100">Real-Time Simulation</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                {statusLabels[orderStatus]}
              </h2>
              <p className="text-gray-600 text-lg">
                {orderStatus === 'idle' && '📦 Click "Place Order" to start the simulation'}
                {orderStatus === 'delivered' && '✅ Your order has been delivered successfully!'}
                {orderStatus !== 'idle' && orderStatus !== 'delivered' && '🚀 Your order is being processed...'}
              </p>
            </div>

            <ProgressBar progress={progress} />

            <div className="my-8 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200">
              <DeliveryTruck position={truckPosition} />
            </div>

            <div className="mb-8">
              <StatusTimeline
                currentStatus={orderStatus}
                statusStages={statusStages}
                statusLabels={statusLabels}
              />
            </div>

            <SimulationControls
              orderStatus={orderStatus}
              isPaused={isPaused}
              onStart={startSimulation}
              onPause={pauseSimulation}
              onReset={resetSimulation}
            />
          </div>

          <div className="space-y-6">
            {orderStatus !== 'idle' && orderStatus !== 'delivered' && (
              <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-3xl shadow-2xl p-8 text-white">
                <Timer timeRemaining={timeRemaining} />
              </div>
            )}

            <div className="bg-gradient-to-br from-emerald-400 to-teal-600 rounded-3xl shadow-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-3 flex items-center">
                <span className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-2">ℹ️</span>
                Simulation Info
              </h3>
              <ul className="text-sm space-y-2">
                <li>✓ Auto transitions every 3s</li>
                <li>✓ Real-time truck animation</li>
                <li>✓ Live countdown timer</li>
                <li>✓ Pause/Resume control</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-pink-400 to-purple-600 rounded-3xl shadow-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-3">Status:</h3>
              <div className="text-2xl font-bold">{statusLabels[orderStatus]}</div>
              <div className="text-sm mt-2 opacity-90">Progress: {Math.round(progress)}%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map(toast => (
          <ToastNotification
            key={toast.id}
            message={toast.message}
            status={toast.status}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
