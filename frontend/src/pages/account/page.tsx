import Button from "@/_components/atoms/Button.js";
import ButtonLink from "@/_components/atoms/ButtonLink.js";
import Card from "@/_components/atoms/Card.js";
import { useAccount } from "./hooks.js";

export const title = "Account · Study";

function Account() {
  const account = useAccount();

  return (
    <main className="wrap account-page">
      <p className="kicker">Account</p>
      <ura-if cond={!account.signed}>
        <h1>Sign in to keep chats.</h1>
        <p className="lead">Study asks for an account before the first question. Create one, or return if you already keep a shelf.</p>
        <div className="hero-actions">
          <ButtonLink href="/login">Sign in</ButtonLink>
          <ButtonLink href="/signup" variant="outline">Create account</ButtonLink>
        </div>
      </ura-if>
      <ura-if cond={account.signed}>
        <h1>Your Study account.</h1>
        <p className="lead">The email stays on this page. Leave from here when you are done.</p>
        <Card className="account-card">
          <p className="kicker">Signed in</p>
          <h2>{account.name || account.email || "Account"}</h2>
          <p className="lead">{account.email}</p>
          <p className="lead">{account.shelfLine}</p>
          <p className="lead">{account.houseLine}</p>
          <div className="hero-actions">
            <ButtonLink href="/shelf">Open the shelf</ButtonLink>
            <ButtonLink href="/chat" variant="outline">Open chat</ButtonLink>
            <Button variant="ghost" onclick={account.leave}>Leave</Button>
          </div>
        </Card>
      </ura-if>
    </main>
  );
}

export default Account;
