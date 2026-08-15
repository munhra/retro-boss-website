import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Retro Boss",
  description: "Privacy Policy for Retro Boss, a game by MunhraSoft Games.",
  openGraph: {
    type: "article",
    title: "Privacy Policy — Retro Boss",
    description: "Privacy Policy for Retro Boss, a game by MunhraSoft Games.",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy — Retro Boss",
    description: "Privacy Policy for Retro Boss, a game by MunhraSoft Games.",
    images: [],
  },
};

export default function PrivacyPolicy() {
  return (
    <main className="policy-page" lang="en">
      <header className="site-header policy-header">
        <Link className="brand" href="/" aria-label="Return to Retro Boss">
          <span className="brand-mark">RB</span>
          <span>RETRO BOSS</span>
        </Link>
        <nav aria-label="Privacy policy navigation">
          <Link href="/">Back to the site</Link>
        </nav>
      </header>

      <article className="policy-document">
        <div className="policy-title">
          <p className="eyebrow">MUNHRASOFT GAMES</p>
          <h1>Privacy Policy</h1>
          <p>Retro Boss · Android: <code>com.munhrasoftgames.retroboss</code></p>
          <dl>
            <div><dt>Last updated</dt><dd>August 13, 2026</dd></div>
            <div><dt>Contact</dt><dd><a href="mailto:munhrasoft.play@gmail.com">munhrasoft.play@gmail.com</a></dd></div>
          </dl>
        </div>

        <section>
          <p>This Privacy Policy explains how Retro Boss handles information relating to its players.</p>
        </section>

        <section>
          <h2>Audience and age-range verification</h2>
          <p>Retro Boss is intended for people aged 13 and older. Before initializing advertising or analytics services, the game asks the player to select a neutral age range: under 13, 13 to 17, or 18 and older. This selection is stored only on the device.</p>
          <ul>
            <li>People who indicate that they are under 13 cannot access the game, and no advertising or analytics SDK is initialized.</li>
            <li>For people aged 13 to 17, the Unity Analytics SDK is not initialized. Advertising requests receive age-appropriate treatment for teens, without personalization and with content rated for general audiences.</li>
            <li>For people aged 18 and older, Analytics remains disabled until the player makes an affirmative choice. Applicable advertising choices are presented through the Google User Messaging Platform (UMP).</li>
          </ul>
        </section>

        <section>
          <h2>Data stored only on the device</h2>
          <p>The game uses Unity&apos;s local storage (<code>PlayerPrefs</code>) to save progress, gold, unlocked rooms, privacy preferences and age range. MunhraSoft Games does not send this progress data to its own server. It can be removed by clearing the app&apos;s data or uninstalling the app.</p>
        </section>

        <section>
          <h2>Rewarded advertising</h2>
          <p>Retro Boss uses Google AdMob to offer optional rewarded videos. Players can continue without watching an ad. The Google Mobile Ads SDK may collect and share the following information with Google:</p>
          <ul>
            <li>IP address, which may indicate an approximate location;</li>
            <li>interactions with the app and advertising, such as app launches, taps and ad views;</li>
            <li>diagnostic information and app or SDK performance data;</li>
            <li>device or installation identifiers, including the advertising identifier when permitted.</li>
          </ul>
          <p>This information is used for ad delivery and measurement, analytics, security and fraud prevention. Data is encrypted in transit. For players aged 13 to 17, the game applies the SDK&apos;s treatment for teen users, disables personalized advertising, limits content to a general-audience rating and indicates that the user is under the age of consent.</p>
          <p>At each applicable launch, UMP checks whether a consent message is required. When required, the <strong>Privacy</strong> menu allows the player to reopen advertising privacy choices.</p>
          <p>For more information, see the <a href="https://policies.google.com/privacy">Google Privacy Policy</a> and <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites or apps that use its services</a>.</p>
        </section>

        <section>
          <h2>Optional Unity Analytics for adults</h2>
          <p>For players who indicate that they are 18 or older, the game requests separate consent before enabling Unity Analytics. If authorized, the game sends events concerning:</p>
          <ul>
            <li>level completion and the amount of gold earned;</li>
            <li>rewarded-ad offers, acceptance or refusal;</li>
            <li>ad failures and reward grants.</li>
          </ul>
          <p>These events may be associated with a technical installation identifier. The SDK may also process approximate location, diagnostics, performance information and technical device data. We do not send names, email addresses, messages, contacts, photos, precise location or financial data to Unity Analytics.</p>
          <p>Consent can be withdrawn at any time through the <strong>Privacy</strong> menu. The same menu allows the player to request deletion of data associated with the installation. Analytics remains disabled for players under 18.</p>
          <p>See the <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity Privacy Policy for game players and app users</a>.</p>
        </section>

        <section>
          <h2>Sharing, purposes and retention</h2>
          <p>MunhraSoft Games does not sell personal data. Data processed by the SDKs is shared with Google and Unity, which operate under their own terms and policies to provide advertising, analytics, security, fraud prevention and technical support.</p>
          <p>Google and Unity may process information in other countries. Retention periods are determined by these providers and their settings. Requests relating to access, correction or deletion can be sent to <a href="mailto:munhrasoft.play@gmail.com">munhrasoft.play@gmail.com</a>.</p>
        </section>

        <section>
          <h2>Security</h2>
          <p>The providers state that they use encryption in transit. No storage or transmission method is completely secure, but we limit collection to what is necessary for the features described here and keep Analytics disabled without affirmative consent.</p>
        </section>

        <section>
          <h2>Changes to this policy</h2>
          <p>This policy may be updated when the game, its SDKs or legal requirements change. The date shown at the beginning of this document will indicate its most recent revision.</p>
        </section>

        <Link className="outline-button policy-back" href="/">← Back to Retro Boss</Link>
      </article>
    </main>
  );
}
