import ThreadShelf from "@/_components/organisms/ThreadShelf.js";
import { useShelf } from "./hooks.js";

export const title = "Shelf · Study";

function Shelf() {
  const shelf = useShelf();

  return (
    <main className="wrap shelf-page">
      <header className="page-hero" data-reveal>
        <p className="kicker">The shelf</p>
        <h1>Every saved chat.</h1>
        <p className="lead">Open a thread to continue, or close one you no longer need.</p>
      </header>
      <ThreadShelf
        signed={shelf.signed}
        loading={shelf.loading}
        list={shelf.list}
        flash={shelf.flash}
        onClose={shelf.closeBook}
      />

      <section className="catalog" data-reveal>
        <div className="block-head">
          <p className="kicker">Courses</p>
          <h2>{shelf.courses.length} desks on the catalog.</h2>
        </div>
        <div className="shelf-grid">
          {shelf.courses.map((course) => (
            <article className="shelf-book" key={course.id}>
              <span className="shelf-spine"></span>
              <p className="kicker">{course.subject} · {course.level}</p>
              <h2>{course.title}</h2>
              <p className="lead">{course.blurb}</p>
              <p className="lead">{course.weeks} weeks · {course.lessons} lessons · {course.rating}/5</p>
            </article>
          ))}
        </div>
      </section>

      <section className="catalog" data-reveal>
        <div className="block-head">
          <p className="kicker">Decks</p>
          <h2>Cards waiting on the desk.</h2>
        </div>
        <div className="deck-row">
          {shelf.decks.map((deck) => (
            <article className="deck-card" key={deck.id}>
              <p className="kicker">{deck.tone}</p>
              <h3>{deck.name}</h3>
              <p className="lead">{deck.cards} cards · {deck.due} due</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Shelf;
