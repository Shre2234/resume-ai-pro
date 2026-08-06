import { FaUpload, FaRobot, FaChartLine } from "react-icons/fa";

const steps = [
  {
    icon: <FaUpload size={30} />,
    title: "Upload Resume",
    description:
      "Upload your resume securely in PDF or DOCX format.",
  },
  {
    icon: <FaRobot size={30} />,
    title: "AI Analysis",
    description:
      "Our AI analyzes your resume and compares it with ATS standards.",
  },
  {
    icon: <FaChartLine size={30} />,
    title: "Improve & Apply",
    description:
      "Receive actionable suggestions to improve your resume and increase your interview chances.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-8">

        <div className="text-center">
          <p className="font-semibold uppercase tracking-[0.25em] text-blue-600">
            How It Works
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Three Simple Steps
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Get your resume analyzed in just a few clicks.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white">
                {step.icon}
              </div>

              <div className="mb-4 text-sm font-bold text-blue-600">
                STEP {index + 1}
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {step.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}