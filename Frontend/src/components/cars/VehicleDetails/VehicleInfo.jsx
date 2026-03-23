import { Users, Settings, Fuel } from "lucide-react";

export default function VehicleInfo({ vehicle }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <p className="mb-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
          Premium Selection
        </p>
        <h2 className="text-2xl font-bold text-slate-800">
          {vehicle.brand} {vehicle.name}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Available at {vehicle.agency} ({vehicle.city})
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 text-sm">
        <div className="flex items-center gap-2">
          <Users size={20} className="text-blue-600" />
          <div>
            <p className="text-gray-400">Places</p>
            <p className="font-semibold">{vehicle.seats}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Settings size={20} className="text-blue-600" />
          <div>
            <p className="text-gray-400">Transmission</p>
            <p className="font-semibold">{vehicle.transmission}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Fuel size={20} className="text-blue-600" />
          <div>
            <p className="text-gray-400">Carburant</p>
            <p className="font-semibold">{vehicle.fuel}</p>
          </div>
        </div>
      </div>
    </div>
  );
}