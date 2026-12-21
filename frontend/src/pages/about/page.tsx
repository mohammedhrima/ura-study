import ButtonLink from "@/_components/atoms/ButtonLink.js";
import { useAbout } from "./hooks.js";

export const title = "About · Study";

function About() {
  const about = useAbout();

  return (
    <main className="wrap about-page">
      <p className="kicker">About</p>
      <h1>A local assistant with a quiet shelf.</h1>
      <p className="lead">Brain: {about.brain} · {about.model}. The reply is made on this machine, then stored with the account.</p>
      <section className="cards">
        <article className="card" data-reveal>
          <h2>Local brain</h2>
          <p>Study runs llama.cpp beside the page. If the native brain is offline, chat can fall back to Ollama.</p>
        </article>
        <article className="card" data-reveal>
          <h2>Account first</h2>
          <p>Chat asks you to sign in. That is how each conversation stays attached to the person who asked.</p>
        </article>
        <article className="card" data-reveal>
          <h2>Saved chats</h2>
          <p>The shelf lists every thread. Open one to continue, or close a chat you no longer need.</p>
        </article>
      </section>
      <section className="topic-row">
        {about.topics.map((topic) => (
          <span className="topic-chip" key={topic.id}>{topic.name} · {topic.weight}</span>
        ))}
      </section>
      <section className="source-list">
        {about.sources.map((source) => (
          <article className="card" key={source.id}>
            <h2>{source.title}</h2>
            <p>{source.author} · {source.year} · {source.pages} pages · {source.kind}</p>
            <p>{source.note}</p>
          </article>
        ))}
      </section>
      <div className="hero-actions">
        <ButtonLink href={about.signed ? "/chat" : "/login"}>{about.signed ? "Open chat" : "Sign in"}</ButtonLink>
        <ButtonLink href="/shelf" variant="outline">Open the shelf</ButtonLink>
      </div>
    </main>
  );
}

export default About;
