import { GraduationCap } from "lucide-react";

const LoginBanner = () => {
  return (
    <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 text-white p-12 flex-col justify-between">
      <div>
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-3 rounded-2xl">
            <GraduationCap size={34} />
          </div>

          <h1 className="text-3xl font-bold">
            Student Feedback Portal
          </h1>
        </div>

        <h2 className="mt-20 text-5xl font-bold leading-tight">
          Shape Better
          <br />
          Education
        </h2>

        <p className="mt-6 text-lg text-blue-100 leading-8 max-w-lg">
          A modern platform for collecting, analyzing and managing
          student feedback with powerful dashboards for students,
          faculty and administrators.
        </p>
      </div>

      <div className="text-blue-100">
        © 2026 Student Feedback Portal
      </div>
    </div>
  );
};

export default LoginBanner;