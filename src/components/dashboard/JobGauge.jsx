import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

export default function JobGauge({
  score = 88,
  title = "Job Match",
}) {
  const data = [
    {
      name: title,
      value: score,
      fill: "#16a34a",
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

        <h1 className="text-5xl font-bold text-green-600">
          {score}%
        </h1>

        <p className="text-gray-500 mt-2">
          Excellent Match
        </p>

      </div>

    </div>
  );
}