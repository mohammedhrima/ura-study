import AuthCard from "@/_components/organisms/AuthCard.js";
import { useLogin } from "./hooks.js";

export const title = "Sign in · Study";

function Login() {
  const form = useLogin();

  return (
    <main className="wrap account-page">
      <p className="kicker">Sign in</p>
      <h1>Return to your chats.</h1>
      <p className="lead">Study keeps every conversation with the account. Sign in to open the room and the shelf.</p>
      <AuthCard
        action="Sign in"
        email={form.email}
        password={form.password}
        flash={form.flash}
        waiting={form.waiting}
        switchHref="/signup"
        switchText="No account yet?"
        switchAction="Create one"
        onEmail={form.onEmail}
        onPassword={form.onPassword}
        onSubmit={form.submit}
      />
    </main>
  );
}

export default Login;
