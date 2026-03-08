import { Truck, Building2, MapPin } from 'lucide-react';

interface DeliveryTruckProps {
  position: number;
}

function DeliveryTruck({ position }: DeliveryTruckProps) {
  return (
    <div className="w-full">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Delivery Journey</h3>

      <div className="relative w-full bg-gradient-to-r from-sky-100 via-cyan-50 to-blue-100 rounded-2xl overflow-hidden border-3 border-cyan-300 shadow-lg">
        <div className="relative h-32 flex items-center px-4">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-yellow-100 to-transparent"></div>
          </div>

          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400"></div>

          <div className="relative w-full h-full flex items-center">
            <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col items-center z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-amber-600 rounded-full shadow-lg flex items-center justify-center mb-2 border-4 border-white">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <span className="text-xs font-bold text-gray-700 bg-white px-2 py-1 rounded-full shadow">Warehouse</span>
            </div>

            <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full shadow-lg flex items-center justify-center mb-2 border-4 border-white">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <span className="text-xs font-bold text-gray-700 bg-white px-2 py-1 rounded-full shadow">Destination</span>
            </div>

            <div className="absolute left-24 right-24 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-blue-300 via-cyan-300 to-blue-300 rounded-full">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full" style={{ width: `${position}%`, transition: 'width 1s ease-in-out' }}></div>
            </div>

            <div
              className="absolute top-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out z-20"
              style={{ left: `${Math.min(Math.max(position - 3, 12), 88)}%` }}
            >
              <div className="relative group">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg whitespace-nowrap">
                  {Math.round(position)}%
                </div>
                <Truck className="w-14 h-14 text-blue-600 drop-shadow-lg animate-bounce" />
              </div>
            </div>
          </div>

          <div className="absolute bottom-3 left-0 right-0 flex justify-between px-8 text-xs font-semibold text-gray-600">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeliveryTruck;
