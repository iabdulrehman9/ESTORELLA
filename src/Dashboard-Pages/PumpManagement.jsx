import { Fuel, Plus, Settings, ToggleLeft } from "lucide-react";

const pumps = [
  {
    id: 1,
    name: "Pump A",
    fuelType: "Petrol",
    nozzles: 4,
    status: "Active",
  },
  {
    id: 2,
    name: "Pump B",
    fuelType: "Diesel",
    nozzles: 2,
    status: "Inactive",
  },
  {
    id: 3,
    name: "Pump C",
    fuelType: "Petrol",
    nozzles: 6,
    status: "Active",
  },
];

export default function PumpManagement() {
  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Pump Management
          </h1>
          <p className="text-sm text-gray-500">
            Manage fuel pumps and configurations
          </p>
        </div>

        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <Plus size={18} />
          Add Pump
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-white p-4 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">Total Pumps</p>
          <h2 className="text-2xl font-bold">3</h2>
        </div>

        <div className="bg-white p-4 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">Active Pumps</p>
          <h2 className="text-2xl font-bold text-green-600">2</h2>
        </div>

        <div className="bg-white p-4 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">Inactive Pumps</p>
          <h2 className="text-2xl font-bold text-red-600">1</h2>
        </div>

      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">

        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-700">
            Pump List
          </h2>
        </div>

        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left p-3">Pump Name</th>
              <th className="text-left p-3">Fuel Type</th>
              <th className="text-left p-3">Nozzles</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {pumps.map((pump) => (
              <tr key={pump.id} className="border-t hover:bg-gray-50">

                <td className="p-3 font-medium flex items-center gap-2">
                  <Fuel size={16} className="text-blue-600" />
                  {pump.name}
                </td>

                <td className="p-3">{pump.fuelType}</td>

                <td className="p-3">{pump.nozzles}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      pump.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {pump.status}
                  </span>
                </td>

                <td className="p-3 flex gap-2">
                  <button className="p-2 rounded-lg hover:bg-gray-100">
                    <Settings size={16} />
                  </button>

                  <button className="p-2 rounded-lg hover:bg-gray-100">
                    <ToggleLeft size={16} />
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}