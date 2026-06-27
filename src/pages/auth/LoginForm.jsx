import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";

import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import RoleSelector from "../../components/ui/RoleSelector";

function LoginForm() {
  const [selectedRole, setSelectedRole] = useState("Student");

  const navigate = useNavigate();

  function handleLogin() {
    if (selectedRole === "Admin") {
      navigate("/admin");
    } else if (selectedRole === "Faculty") {
      navigate("/faculty");
    } else {
      navigate("/student");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="w-full max-w-md shadow-2xl">
        <h2 className="text-3xl font-bold text-slate-800">
          Welcome Back 👋
        </h2>

        <p className="mt-2 text-slate-500">
          Login to continue
        </p>

        <div className="mt-6">
          <RoleSelector
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
          />
        </div>

        <div className="mt-6 space-y-5">
          <Input
            label="Email"
            placeholder="Enter your email"
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter password"
          />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <button
              type="button"
              className="text-blue-600 hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <Button
            className="w-full py-3"
            onClick={handleLogin}
          >
            Login as {selectedRole}
          </Button>
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Contact administrator if you don't have access.
        </p>
      </Card>
    </motion.div>
  );
}

export default LoginForm;