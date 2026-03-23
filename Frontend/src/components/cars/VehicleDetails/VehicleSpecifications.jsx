export default function VehicleSpecifications({ vehicle }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 border-b border-slate-200 pb-3">
        <h3 className="text-lg font-semibold text-slate-800">Specifications</h3>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <p className="text-sm text-slate-400">Brand</p>
          <p className="font-semibold text-slate-800">{vehicle.brand}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Model</p>
          <p className="font-semibold text-slate-800">{vehicle.name}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Category</p>
          <p className="font-semibold text-slate-800">{vehicle.category}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Mileage</p>
          <p className="font-semibold text-slate-800">{vehicle.kilometrage} km</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Plate Number</p>
          <p className="font-semibold text-slate-800">{vehicle.immatriculation}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Agency</p>
          <p className="font-semibold text-slate-800">{vehicle.agency}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">City</p>
          <p className="font-semibold text-slate-800">{vehicle.city}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Status</p>
          <p className="font-semibold capitalize text-slate-800">{vehicle.status}</p>
        </div>
      </div>
    </div>
  );
}