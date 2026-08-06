import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

export default function ATSGauge({
  score = 93,
  title = "ATS Score",
}) {
  const data = [
    {
      name: title,
      value: score,
      fill: "#2563eb",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center">

      <h2 className="text-xl font-semibold mb-4">
        {title}
      </h2>

      <RadialBarChart
        width={250}
        height={250}
        cx="50%"
        cy="50%"
        innerRadius="70%"
        outerRadius="100%"
        barSize={18}
        data={data}
        startAngle={90}
        endAngle={-270}
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          tick={false}
        />

        <RadialBar
          background
          clockWise
          dataKey="value"
        />
      </RadialBarChart>

      <div className="-mt-36 text-center">

        <h1 className="text-5xl font-bold text-blue-600">
          {score}%
        </h1>

        <p className="text-gray-500 mt-2">
          Resume Ready
        </p>

      </div>

    </div>
  );
}