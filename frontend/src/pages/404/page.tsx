import ButtonLink from "@/_components/atoms/ButtonLink.js";

export const title = "Lost · Study";

function Missing() {
  return (
    <main className="wrap missing">
      <p className="kicker">404</p>
      <h1>This page is not here.</h1>
      <ButtonLink href="/">Return home</ButtonLink>
    </main>
  );
}

export default Missing;
