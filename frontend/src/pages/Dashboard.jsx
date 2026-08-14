import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

export default function Dashboard() {

  const [data, setData] = useState({
    openingBalance: 0,
    purchases: 0,
    transfersIn: 0,
    transfersOut: 0,
    netMovement: 0,
    assigned: 0,
    expended: 0,
    closingBalance: 0
  });

  const [baseId, setBaseId] = useState("");
  const [equipmentTypeId, setEquipmentTypeId] = useState("");

  const [showMovement, setShowMovement] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadDashboard = async () => {

    try {
      setLoading(true);

      let url = "/dashboard";

      const params = [];

      if (baseId) {
        params.push(`baseId=${baseId}`);
      }

      if (equipmentTypeId) {
        params.push(`equipmentTypeId=${equipmentTypeId}`);
      }

      if (params.length > 0) {
        url += "?" + params.join("&");
      }

      const response = await api.get(url);

      setData(response.data);

    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, [baseId, equipmentTypeId]);

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <main className="p-6 max-w-7xl mx-auto">

        {/* Header */}

        <div className="mb-6">

          <h2 className="text-2xl font-bold text-slate-800">
            Dashboard
          </h2>

          <p className="text-gray-500 mt-1">
            Military asset inventory overview
          </p>

        </div>

        {/* Filters */}

        <div className="bg-white rounded-xl border p-5 mb-6">

          <div className="flex flex-wrap gap-4 items-end">

            <div>
              <label className="block text-sm font-medium mb-2">
                Base
              </label>

              <select
                value={baseId}
                onChange={(e) => setBaseId(e.target.value)}
                className="border rounded-lg px-4 py-2 min-w-48"
              >
                <option value="">All Bases</option>
                <option value="1">Fort Alpha</option>
                <option value="2">Fort Bravo</option>
                <option value="3">Fort Charlie</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Equipment Type
              </label>

              <select
                value={equipmentTypeId}
                onChange={(e) => setEquipmentTypeId(e.target.value)}
                className="border rounded-lg px-4 py-2 min-w-48"
              >
                <option value="">All Equipment</option>
                <option value="1">M4 Carbine</option>
                <option value="2">Humvee</option>
                <option value="3">5.56mm Ammo</option>
                <option value="4">AK-47</option>
                <option value="5">Military Truck</option>
                <option value="6">7.62mm Ammo</option>
              </select>
            </div>

            <button
              onClick={() => {
                setBaseId("");
                setEquipmentTypeId("");
              }}
              className="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Clear Filters
            </button>

          </div>

        </div>

        {/* Loading */}

        {loading && (
          <div className="text-center py-5 text-gray-500">
            Loading dashboard...
          </div>
        )}

        {/* Statistics */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

          <StatCard
            title="Opening Balance"
            value={data.openingBalance}
            icon="📦"
          />

          <StatCard
            title="Net Movement"
            value={data.netMovement}
            icon="🔄"
            onClick={() => setShowMovement(true)}
          />

          <StatCard
            title="Assigned"
            value={data.assigned}
            icon="👤"
          />

          <StatCard
            title="Expended"
            value={data.expended}
            icon="📤"
          />

        </div>

        {/* Closing Balance */}

        <div className="mt-5">

          <div className="bg-white rounded-xl border p-6 shadow-sm">

            <p className="text-sm text-gray-500 font-medium">
              Closing Balance
            </p>

            <h2 className="text-4xl font-bold text-slate-800 mt-2">
              {data.closingBalance}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Opening + Net Movement − Assigned − Expended
            </p>

          </div>

        </div>

        {/* Movement Summary */}

        <div className="bg-white rounded-xl border p-6 mt-5">

          <h3 className="font-bold text-lg mb-5">
            Movement Summary
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            <div>
              <p className="text-sm text-gray-500">
                Purchases
              </p>

              <p className="text-xl font-bold mt-1">
                {data.purchases}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Transfers In
              </p>

              <p className="text-xl font-bold mt-1">
                {data.transfersIn}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Transfers Out
              </p>

              <p className="text-xl font-bold mt-1">
                {data.transfersOut}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Net Movement
              </p>

              <p className="text-xl font-bold mt-1">
                {data.netMovement}
              </p>
            </div>

          </div>

        </div>

      </main>

      {/* Net Movement Modal */}

      {showMovement && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-xl p-6 w-full max-w-md">

            <div className="flex justify-between items-center mb-5">

              <h3 className="text-xl font-bold">
                Net Movement Details
              </h3>

              <button
                onClick={() => setShowMovement(false)}
                className="text-gray-500 text-xl"
              >
                ×
              </button>

            </div>

            <div className="space-y-4">

              <div className="flex justify-between">
                <span>Purchases</span>
                <strong>{data.purchases}</strong>
              </div>

              <div className="flex justify-between">
                <span>Transfers In</span>
                <strong>{data.transfersIn}</strong>
              </div>

              <div className="flex justify-between">
                <span>Transfers Out</span>
                <strong>{data.transfersOut}</strong>
              </div>

              <hr />

              <div className="flex justify-between text-lg">
                <span>Net Movement</span>
                <strong>
                  {data.netMovement}
                </strong>
              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}