export default function ProgressBar({ value, color = "bg-blue-600" }) {
  return (
    <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
      <div
        className={`h-2 rounded-full ${color}`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}