export default function StatCard({ title, value, icon, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl border border-gray-200 p-6 shadow-sm ${
        onClick ? "cursor-pointer hover:shadow-md transition" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            {value}
          </h2>
        </div>

        <div className="text-2xl">
          {icon}
        </div>
      </div>
    </div>
  );
}