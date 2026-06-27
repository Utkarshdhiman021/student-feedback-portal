import LoginBanner from "./LoginBanner";
import LoginForm from "./LoginForm";

const Login = () => {
  return (
    <div className="min-h-screen flex bg-slate-100">
      <LoginBanner />

      <div className="flex flex-1 items-center justify-center p-8">
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;