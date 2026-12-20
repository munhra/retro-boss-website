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
          <a href="#how-to-play">How to play</a>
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
            <div className="store-badges">
              <a className="store-badge" href="https://play.google.com/store/apps/details?id=com.munhrasoftgames.retroboss">
                <span className="store-play-icon" aria-hidden="true" />
                <span><small>Get it on</small><strong>Google Play</strong></span>
              </a>
              <div className="store-badge store-badge-upcoming">
                <span className="store-app-icon" aria-hidden="true">A</span>
                <span><small>Coming soon to the</small><strong>App Store</strong></span>
              </div>
            </div>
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

      <section className="tutorial-section" id="how-to-play" aria-labelledby="tutorial-title">
        <div className="tutorial-heading">
          <p className="section-number">LEARN TO DEFEND</p>
          <h2 id="tutorial-title">Your first dungeon defense.</h2>
          <p>Watch the walkthrough, or follow the illustrated guide at your own pace.</p>
        </div>
        <div className="tutorial-watch">
          <div className="tutorial-video-copy">
            <p className="eyebrow">WATCH THE TUTORIAL</p>
            <h3>From your first monster<br />to your first evolution.</h3>
            <p>See how to choose a room, place a Scorpion, earn gold and use BLAST before unlocking Scorpion Rank II.</p>
            <p className="tutorial-video-note" id="tutorial-video-note">1 min 31 sec · English on-screen captions · No audio</p>
            <a className="outline-button" href="#illustrated-guide">Follow the illustrated guide</a>
          </div>
          <div className="tutorial-player">
            <video controls playsInline preload="none" poster="/tutorial/video-poster.jpg" width="720" height="1920" aria-label="Retro Boss gameplay tutorial in English" aria-describedby="tutorial-video-note">
              <source src="/tutorial/retroboss-tutorial-english.mp4" type="video/mp4" />
              <track kind="captions" src="/tutorial/retroboss-tutorial-english.vtt" srcLang="en" label="English" />
              Your browser does not support this video. <a href="/tutorial/retroboss-tutorial-english.mp4">Download the tutorial</a>.
            </video>
          </div>
        </div>
        <div className="tutorial-guide-heading" id="illustrated-guide">
          <p className="section-number">PLAY AT YOUR OWN PACE</p>
          <h3>Build your defense, room by room.</h3>
          <p>Tap any screenshot to see it in full size.</p>
        </div>
        <ol className="tutorial-grid">
          {[
            { image: "protect-your-boss", title: "Protect your boss", alt: "The boss at the top of an empty dungeon, with three hearts, 45 gold and Level 1 shown", text: "Stop the invading heroes before they reach the boss at the top of your dungeon. Keep an eye on the hearts: they show your boss’s health." },
            { image: "choose-a-monster", title: "Choose a room and a monster", alt: "Monster collection showing Scorpion Rank I, its stats and its 15-gold cost", text: "Tap an empty room to open your collection, then tap a monster card to place it there. Check its stats and price first. Scorpion Rank I costs 15 gold." },
            { image: "place-your-monster", title: "Spend your gold wisely", alt: "Scorpion guarding a lower room with 30 gold left after the first purchase", text: "Placing a monster spends gold. Your first Scorpion takes your starting gold from 45 to 30. Plan which rooms to defend before buying more monsters." },
            { image: "earn-more-gold", title: "Let your monsters fight", alt: "Scorpion fighting an invading hero while the player's gold increases", text: "Your monsters fight automatically. Defeat heroes to earn more gold, then place more defenders to strengthen the route to your boss." },
            { image: "use-blast", title: "Use BLAST at the right moment", alt: "BLAST hitting an invading hero, with its cooldown counter visible", text: "Tap BLAST to damage enemies in the tower. Each use costs one heart of boss health and has a 5-second cooldown. Use it when your defense needs help." },
            { image: "scorpion-evolution", title: "Unlock a stronger Scorpion", alt: "Scorpion Rank II unlock screen showing improved stats and a 20-gold shop cost", text: "Keep defeating heroes. Scorpion Rank II can unlock after clearing Level 10 with at least 18 hero defeats counted toward its evolution. Review its new stats, tap Continue and find it in your collection. Placing Rank II costs 20 gold." },
          ].map((step) => (
            <li key={step.image}>
              <a className="tutorial-screenshot" href={`/tutorial/${step.image}.jpg`} target="_blank" rel="noopener noreferrer" aria-label={`Open screenshot: ${step.title}`}>
                <img src={`/tutorial/${step.image}.jpg`} alt={step.alt} width="720" height="1600" loading="lazy" decoding="async" />
              </a>
              <div className="tutorial-step-copy"><h4>{step.title}</h4><p>{step.text}</p></div>
            </li>
          ))}
        </ol>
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
          <a href="#how-to-play">How to play</a>
          <Link href="/privacidade">Privacy</Link>
          <Link href="/terms/">Terms of Service</Link>
          <a href="mailto:munhrasoft.play@gmail.com">Support</a>
        </div>
      </footer>
    </main>
  );
}
