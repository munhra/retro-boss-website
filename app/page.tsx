import Link from "next/link";

export default function Home() {
  return (
    <main lang="en">
      <header className="site-header">
        <Link className="brand" href="#inicio" aria-label="Retro Boss — home">
          <span className="brand-mark">RB</span>
          <span>RETRO BOSS</span>
        </Link>
        <nav aria-label="Main navigation">
          <a href="#sobre">The game</a>
          <Link href="/privacidade">Privacy</Link>
          <Link href="/terms/">Terms of Service</Link>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">A MUNHRASOFT GAMES ADVENTURE</p>
          <h1>YOU ARE THE BOSS.<br />DEFEND YOUR DUNGEON.</h1>
          <p className="hero-lead">
            Take control of powerful monsters, strengthen your dungeon&apos;s
            defenses and stop wave after wave of invading heroes.
          </p>
          <div className="hero-actions">
            <span className="status-pill">Coming soon to Google Play</span>
            <a className="text-link" href="#sobre">Discover the game ↓</a>
          </div>
        </div>

        <div className="hero-art" aria-label="Retro Boss defending the dungeon from an invading hero">
          <div className="art-halo" />
          <img src="/og.png" alt="Retro Boss facing an invading hero inside the dungeon" />
          <span className="pixel-spark spark-one" />
          <span className="pixel-spark spark-two" />
          <span className="pixel-spark spark-three" />
        </div>
      </section>

      <section className="intro" id="sobre">
        <p className="section-number">01 / THE MISSION</p>
        <h2>Every room is a new line of defense.</h2>
        <p>
          Choose the monster that will guard each room, upgrade its abilities
          and defeat increasingly powerful heroes before they conquer your dungeon.
        </p>
      </section>

      <section className="battle-section" aria-labelledby="battle-title">
        <div className="battle-copy">
          <p className="section-number">02 / THE BATTLE</p>
          <h2 id="battle-title">Your monster.<br />Endless invaders.</h2>
          <p>
            Attack, defend and choose the right moment to use your resources.
            Every defeated hero earns gold to strengthen your next defense.
          </p>
        </div>
        <div className="battle-stage" aria-label="A monster defending the dungeon from an invading hero">
          <span className="stage-label">DEFEND!</span>
          <img className="boss-sprite" src="/boss-idle.png" alt="Monster controlled by the player" />
          <span className="stage-message">THE DUNGEON<br />IS YOURS</span>
          <img className="hero-sprite" src="/hero-idle.png" alt="Invading hero" />
          <div className="stage-floor" />
        </div>
      </section>

      <section className="feature-grid" aria-label="Game features">
        <article>
          <span className="feature-index">01</span>
          <h3>Strengthen your monsters</h3>
          <p>Earn gold, upgrade your defenders and prepare the next room.</p>
          <img className="feature-icon" src="/gold-icon.png" alt="Gold coin from the game" />
        </article>
        <article>
          <span className="feature-index">02</span>
          <h3>Protect the dungeon</h3>
          <p>Each room places a new monster against increasingly dangerous invading heroes.</p>
          <span className="door-icon" aria-hidden="true">▥</span>
        </article>
        <article>
          <span className="feature-index">03</span>
          <h3>Play at your own pace</h3>
          <p>Rewarded ads are optional. Your adventure continues even if you skip them.</p>
          <span className="heart-icon" aria-hidden="true">♥</span>
        </article>
      </section>

      <section className="privacy-callout">
        <div>
          <p className="section-number">TRANSPARENCY</p>
          <h2>Your choices matter.</h2>
          <p>
            Learn how Retro Boss handles data, advertising and privacy choices
            for players aged 13 and older.
          </p>
        </div>
        <Link className="outline-button" href="/privacidade">Read the Privacy Policy</Link>
      </section>

      <footer>
        <div>
          <strong>RETRO BOSS</strong>
          <span>© 2026 MunhraSoft Games</span>
        </div>
        <div className="footer-links">
          <Link href="/privacidade">Privacy</Link>
          <Link href="/terms/">Terms of Service</Link>
          <a href="mailto:munhrasoft.play@gmail.com">Support</a>
        </div>
      </footer>
    </main>
  );
}
