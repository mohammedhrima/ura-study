import { paintChrome, useLayout } from "./hooks.js";
import Mark from "@/_components/atoms/Mark.js";
import ButtonLink from "@/_components/atoms/ButtonLink.js";

function AppLayout(_props: { children?: unknown }, children: unknown) {
  const chrome = useLayout();

  return (
    <div className={`shell ${chrome.chatMode ? "chat-mode" : ""}`}>
      <exec call={() => paintChrome()} />
      <header className={`top ${chrome.menu ? "open" : ""}`}>
        <a className="logo" href="/">
          <Mark letter="S" />
          <span>
            Study
            <small>local assistant</small>
          </span>
        </a>
        <button
          className="burger"
          type="button"
          aria-label="Menu"
          onclick={chrome.toggleMenu}
        >
          <span></span>
          <span></span>
        </button>
        <nav className="nav">
          <a className={chrome.homeOn ? "on" : ""} href="/">Home</a>
          <a className={chrome.chatOn ? "on" : ""} href="/chat">Chat</a>
          <a className={chrome.shelfOn ? "on" : ""} href="/shelf">Shelf</a>
          <a className={chrome.aboutOn ? "on" : ""} href="/about">About</a>
          <a className={chrome.accountOn ? "on" : ""} href="/account">Account</a>
        </nav>
        <div className="who">
          <span className="lamp-chip">{chrome.chip}</span>
          <ButtonLink className="top-cta" href={chrome.signed ? "/chat" : "/login"}>{chrome.signed ? "Open chat" : "Sign in"}</ButtonLink>
          {chrome.signed ? (
            <a className={chrome.accountOn ? "account-link on" : "account-link"} href="/account">
              {chrome.email || "Account"}
            </a>
          ) : null}
        </div>
      </header>
      <div className="page" key={chrome.path}>{children}</div>
      <footer className="foot">
        <div>
          <p className="logo-mini">Study</p>
          <p>A local assistant that keeps the conversation on this machine.</p>
        </div>
        <div className="foot-links">
          <a href="/chat">Open chat</a>
          <a href="/shelf">Open the shelf</a>
          <a href="/about">About Study</a>
          <a href="/account">Account</a>
        </div>
        <p className="foot-note">Ura · UraJS · MongoDB</p>
      </footer>
    </div>
  );
}

export default AppLayout;
