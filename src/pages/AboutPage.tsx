export function AboutPage() {
  return (
    <main>
      <h1>About</h1>

      <section className="author-section">
        <h2>Author</h2>

        <div className="author-info">
          <img
            className="author-avatar"
            src="https://github.com/ForestDeerr.png"
            alt="Yegor Gerasimchik"
          />

          <div>
            <p>Yegor Gerasimchik</p>
            <a href="https://github.com/ForestDeerr" target="_blank" rel="noreferrer">
              GitHub profile
            </a>
          </div>
        </div>
      </section>

      <section>
        <h2>About the project</h2>
        <p>This project was created as part of the Rolling Scopes School React course.</p>
        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noreferrer">
          RS School React Course
        </a>
      </section>
    </main>
  );
}
