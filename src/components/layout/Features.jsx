import {
  FaRobot,
  FaChartLine,
  FaBriefcase,
  FaUserTie,
  FaRoad,
  FaFileAlt,
} from "react-icons/fa";

import FeatureCard from "../ui/FeatureCard";

const features = [
  {
    icon: <FaRobot size={32} />,
    title: "AI Resume Analysis",
    description:
      "Receive detailed AI-powered suggestions to improve your resume and increase recruiter visibility.",
  },
  {
    icon: <FaFileAlt size={32} />,
    title: "ATS Score",
    description:
      "Measure how well your resume performs against Applicant Tracking Systems.",
  },
  {
    icon: <FaBriefcase size={32} />,
    title: "Job Matching",
    description:
      "Compare your resume with job descriptions and identify missing keywords.",
  },
  {
    icon: <FaUserTie size={32} />,
    title: "Interview Preparation",
    description:
      "Generate interview questions tailored to your resume and target role.",
  },
  {
    icon: <FaChartLine size={32} />,
    title: "Skill Gap Analysis",
    description:
      "Discover missing technical skills and receive personalized recommendations.",
  },
  {
    icon: <FaRoad size={32} />,
    title: "Career Roadmap",
    description:
      "Receive an AI-generated learning roadmap to accelerate your career growth.",
  },
];

export default function Features() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-8">

        <div className="text-center">

          <p className="font-semibold uppercase tracking-[0.25em] text-blue-600">
            Features
          </p>

          <h2 className="mt-4 text-5xl font-extrabold text-slate-900">
            Everything You Need
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            ResumeAI Pro combines artificial intelligence, ATS optimization,
            job matching, and interview preparation into one modern platform.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}

        </div>

      </div>
    </section>
  );
}