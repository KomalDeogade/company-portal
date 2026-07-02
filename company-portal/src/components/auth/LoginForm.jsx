import useAuth from "../../hooks/useAuth";
import Button from "../common/Button";
import Card from "../common/Card";

function LoginForm() {
  const { login } = useAuth();

  return (
    <Card>
      <h2 className="text-3xl font-bold text-center text-slate-800">
        Welcome Back
      </h2>

      <p className="text-center text-slate-500 mt-2 mb-8">
        Sign in with Keycloak to continue
      </p>

      <Button onClick={() => login()}>
        LOGIN WITH KEYCLOAK
      </Button>

      <p className="text-center text-xs text-slate-400 mt-6">
        Powered by Keycloak
      </p>
    </Card>
  );
}

export default LoginForm;
