import AuthCard from "@/_components/organisms/AuthCard.js";
import { useSignup } from "./hooks.js";

export const title = "Create account · Study";

function Signup() {
  const form = useSignup();

  return (
    <main className="wrap account-page">
      <p className="kicker">Create account</p>
      <h1>Keep the conversation.</h1>
      <p className="lead">An account is required to chat. The model and the saved threads stay on this machine.</p>
      <AuthCard
        action="Create account"
        email={form.email}
        password={form.password}
        flash={form.flash}
        waiting={form.waiting}
        switchHref="/login"
        switchText="Already have an account?"
        switchAction="Sign in"
        onEmail={form.onEmail}
        onPassword={form.onPassword}
        onSubmit={form.submit}
      />
    </main>
  );
}

export default Signup;
