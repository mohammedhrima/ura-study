import ButtonLink from "@/_components/atoms/ButtonLink.js";
import { useHome } from "./hooks.js";

export const title = "Study · local assistant";

function Home() {
  const home = useHome();

  return (
    <main className="wrap home">
      <p className="kicker">Local model</p>
      <h1>Ask anything.<br />Keep it on this machine.</h1>
      <p className="lead">Study is a general assistant. The backend runs llama.cpp and BLAS, then stores your chats in MongoDB.</p>
      <p className="lead">Brain: {home.brain} · {home.model}</p>
      <div className="hero-actions">
        <ButtonLink href={home.signed ? "/chat" : "/login"}>{home.signed ? "Open chat" : "Sign in to chat"}</ButtonLink>
        <ButtonLink href="/shelf" variant="outline">Open the shelf</ButtonLink>
      </div>

      <section className="cards">
        <article className="card" data-reveal>
          <h2>Chat</h2>
          <p>Sign in, ask a question, and wait for the local reply.</p>
          <a href="/chat">Open chat</a>
        </article>
        <article className="card" data-reveal>
          <h2>Shelf</h2>
          <p>Every saved chat sits on its own page, ready to open again.</p>
          <a href="/shelf">Browse chats</a>
        </article>
        <article className="card" data-reveal>
          <h2>About</h2>
          <p>See how the brain, the account, and the stored chats fit together.</p>
          <a href="/about">Read more</a>
        </article>
      </section>
    </main>
  );
}

export default Home;
