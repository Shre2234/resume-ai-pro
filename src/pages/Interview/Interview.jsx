import DashboardLayout from "../../layouts/DashboardLayout";

export default function Interview() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold">
        AI Interview Preparation
      </h1>

      <p className="mt-4 text-slate-500">
        Generate personalized interview questions based on your resume.
      </p>
    </DashboardLayout>
  );
}