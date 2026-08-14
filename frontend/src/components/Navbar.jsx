import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">

      <div>
        <h1 className="text-lg font-bold">
          Military Asset Management
        </h1>

        <p className="text-xs text-slate-300">
          Asset Control & Logistics
        </p>
      </div>

      <div className="flex items-center gap-5">

        <div className="text-right">
          <p className="text-sm font-semibold">
            {user?.username}
          </p>

          <p className="text-xs text-slate-300">
            {user?.role}
          </p>
        </div>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm"
        >
          Logout
        </button>

      </div>

    </header>
  );
}