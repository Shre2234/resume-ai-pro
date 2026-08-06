import { motion } from "framer-motion";

export default function StatCard({
  title,
  value,
  color = "text-blue-600",
  icon,
}) {
  const progress =
    typeof value === "string" && value.includes("%")
      ? value
      : "80%";

  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{ duration: 0.25 }}
      className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-md hover:shadow-2xl"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h2 className={`mt-3 text-5xl font-bold ${color}`}>
            {value}
          </h2>
        </div>

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 transition group-hover:bg-blue-50">
          {icon ? icon : <span className="text-3xl">📊</span>}
        </div>
      </div>

      <div className="mt-6 h-2 rounded-full bg-slate-100">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"
          style={{ width: progress }}
        />
      </div>
    </motion.div>
  );
}