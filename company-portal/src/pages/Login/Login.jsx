import LoginForm from "../../components/auth/LoginForm";

function Login() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div>

        <h1 className="text-5xl font-bold text-center text-blue-600 mb-3">
          Company Portal
        </h1>

        <p className="text-center text-slate-500 mb-10">
          Enterprise Identity & Access Management
        </p>

        <LoginForm />

      </div>

    </div>
  );
}

export default Login;