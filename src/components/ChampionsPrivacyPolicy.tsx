import React, { useEffect } from 'react';

const link =
  'text-primary-700 underline decoration-primary-400 underline-offset-2 hover:text-primary-900 dark:text-primary-300 dark:hover:text-primary-200';
const h2 = 'mb-3 text-2xl font-semibold text-gray-900 dark:text-white';
const h3 = 'mb-2 mt-5 text-lg font-semibold text-gray-900 dark:text-white';
const EMAIL = 'loopdotstudios@gmail.com';
const META_POLICY = 'https://www.meta.com/legal/quest/privacy-policy/';

const MetaPolicyLink: React.FC = () => (
  <a className={link} href={META_POLICY} target="_blank" rel="noreferrer">
    Meta Privacy Policy
  </a>
);

const Mail: React.FC<{ subject?: string }> = ({ subject }) => (
  <a className={link} href={`mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`}>
    {EMAIL}
  </a>
);

export interface ChampionsGame {
  /** Full store name, e.g. 'Pickleball Champions VR'. */
  game: string;
  /** Sport in lower case, e.g. 'pickleball'. */
  sport: string;
  /** What you hold, plural, e.g. 'paddle'. */
  gearVerb: string;
  /** e.g. 'Paddles & Balls Pack (paddle and ball skins)'. */
  gearPack: string;
  /** The four add-on places. */
  places: string;
  /** What 'Your Room' shows, e.g. 'the court'. */
  mrThing: string;
  /** Extra settings worth listing. */
  settings: string;
  updated: string;
}

/** Privacy policy shared by the Champions VR games (Meta Quest), one instance per game. Reached by direct link only. */
const ChampionsPrivacyPolicy: React.FC<{ g: ChampionsGame }> = ({ g }) => {
  const GAME = g.game;
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Privacy Policy - ${GAME}`;
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => {
      document.title = prevTitle;
      robots.remove();
    };
  }, []);

  return (
    <article className="bg-white px-4 py-16 text-gray-800 dark:bg-gray-900 dark:text-gray-200 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-12 border-b border-gray-200 pb-8 dark:border-gray-700">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
            ExpertGamers
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xl font-medium text-gray-600 dark:text-gray-300">{GAME}</p>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Last updated: {g.updated}</p>
        </header>

        <div className="space-y-10 leading-7">
          <section>
            <h2 className={h2}>1. Who We Are</h2>
            <p>
              {GAME} (&quot;the Game&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is a single-player
              virtual reality {g.sport} game for Meta Quest headsets, made by ExpertGamers, the game studio of
              Abdullah Arif (Pakistan). Abdullah Arif is the data controller (under the EU General Data Protection
              Regulation (GDPR) and similar laws) for the limited data described in this Policy.
            </p>
            <p className="mt-3">
              Privacy questions and data requests: <Mail />
            </p>
          </section>

          <section>
            <h2 className={h2}>2. Scope of This Policy</h2>
            <p>
              This Policy covers the Game on Meta Quest headsets (Quest 2, Quest 3, Quest 3S, Quest Pro). It explains
              what the Game processes, why, where it is kept, and how to delete it. It does not cover the independent
              practices of Meta Platforms, Inc. (your Meta account, the Meta Horizon Store, payments and system
              features such as passthrough), which are governed by the <MetaPolicyLink />.
            </p>
          </section>

          <section>
            <h2 className={h2}>3. Data Stored on Your Headset Only</h2>
            <p>The Game saves the following in its private app storage on your headset. None of it is uploaded to us.</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong>Progress:</strong> which of the 20 opponents you have unlocked, beaten or skipped, your wins,
                losses and best score against each, the champion title, and your statistics (games played, points,
                longest rally, fastest hit).
              </li>
              <li>
                <strong>Settings:</strong> handedness, serve assist, volume (music and effects), haptics, comfort
                and movement options (smooth, teleport or side-step movement), {g.settings}, the last place you played
                and the skins you picked.
              </li>
              <li>
                <strong>Owned add-ons cache:</strong> a list of the add-ons your account owns, so they work offline.
                It contains no User ID. It is signed with a key derived on the headset from the device&apos;s
                identifier, so it cannot be copied to another headset; the identifier itself is never stored or
                sent anywhere.
              </li>
            </ul>
            <p className="mt-3">
              The Game does not ask you to create an account and does not collect your name, email address, contacts,
              location, voice, or payment details.
            </p>
          </section>

          <section>
            <h2 className={h2}>4. Controllers, Headset and Mixed Reality</h2>
            <h3 className={h3}>A. Controllers and headset</h3>
            <p>
              You play with Touch controllers. Controller and headset position are read in real time on the headset
              to move your {g.gearVerb} and play the ball. They are never recorded, stored, or transmitted. The Game does
              not use hand, eye, face or body tracking, and it does not use the microphone.
            </p>
            <h3 className={h3}>B. Passthrough (optional &quot;Your Room&quot; place)</h3>
            <p>
              If you choose the &quot;Your Room&quot; place, {g.mrThing} appears in your real room using passthrough. The
              passthrough image is composed by Meta Horizon OS; the Game cannot see, capture or save it. The Game does
              not ask for or read your Space Setup room data. You can play the full game in the virtual places
              instead.
            </p>
          </section>

          <section>
            <h2 className={h2}>5. Meta Platform Features: User ID and In-App Purchases</h2>
            <p>
              The Game uses these Meta platform features under Meta&apos;s Developer Data Use Policy. It does not use
              friends lists, presence, leaderboards, achievements, cloud saves, voice chat, avatars, your profile
              (name or photo) or age-category data.
            </p>

            <h3 className={h3}>A. Data processed</h3>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Meta User ID:</strong> the ID Meta assigns to your account for this Game, used by Meta&apos;s
                platform calls below. The Game does not read your display name, profile picture, email address or
                friends.
              </li>
              <li>
                <strong>Entitlement result:</strong> a yes/no answer from Meta saying whether your account owns the
                Game.
              </li>
              <li>
                <strong>In-app purchase data:</strong> which add-ons your account owns (the add-on SKU, Meta&apos;s
                purchase ID and purchase time) and each add-on&apos;s store details (name, description, localized
                price) for the in-game shop. The add-ons are optional packs: the {g.gearPack}, the Places Pack (four extra
                places: {g.places}) and the Champions Bundle with both. The add-on places are already included in the
                Game; buying the pack only unlocks them, so nothing extra is downloaded.
              </li>
            </ul>
            <p className="mt-3">
              We never receive card numbers, billing addresses or other payment information. Checkout happens
              entirely in Meta&apos;s own purchase window.
            </p>

            <h3 className={h3}>B. Why it is used</h3>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Ownership check:</strong> to confirm, when the Game starts, that your account owns it.
              </li>
              <li>
                <strong>Selling and unlocking add-ons:</strong> to open Meta checkout when you choose to buy an
                add-on, to read which add-ons you own, and to unlock them in the Game.
              </li>
              <li>
                <strong>Restoring purchases:</strong> purchases belong to your Meta account, so they are restored
                automatically on any headset where you sign in, including after reinstalling.
              </li>
            </ul>
            <p className="mt-3">
              The full game (all 20 opponents and the five free places) can be played without buying anything. This data is
              used for nothing else: not for advertising, analytics, profiling or tracking, and it is never sold or
              shared with third parties.
            </p>

            <h3 className={h3}>C. Where it is kept and for how long</h3>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                The Game handles your User ID only on your headset and only while it is running, to talk to Meta&apos;s
                services. It does not write the User ID to its save files.
              </li>
              <li>
                We (the developer) run no servers. We do not copy, log or store your User ID or purchases anywhere.
              </li>
              <li>
                Purchase records are kept by Meta as part of your Meta account and the Meta Horizon
                Store, under the <MetaPolicyLink />. The sales reports Meta gives us show totals and do not identify
                you.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>6. No Ads, Analytics or Third-Party SDKs</h2>
            <p>
              The Game contains no advertising, no advertising ID, no tracking pixels and no third-party analytics or
              crash-reporting services (such as Google Analytics, Firebase or Unity Analytics). The only online
              services it talks to are Meta&apos;s, as described in Section 5.
            </p>
          </section>

          <section>
            <h2 className={h2}>7. How to Delete Your Data</h2>
            <p>
              Every player can ask for their data to be deleted, wherever they live and whatever their age. Deletion
              is always free of charge, and you do not need to explain why.
            </p>
            <ul className="mt-3 list-disc space-y-3 pl-6">
              <li>
                <strong>Ask us to delete your data:</strong> email{' '}
                <Mail subject={`${GAME} - Delete My Data`} /> with the subject &quot;{GAME} - Delete My
                Data&quot;. You do not need to send your User ID. We will delete anything we
                hold about you (in practice, only support emails) and confirm within 30 days, with steps to remove
                the data Meta holds.
              </li>
              <li>
                <strong>Delete data on your headset:</strong> uninstall the Game. This deletes your progress,
                settings and the owned add-ons cache immediately.
              </li>
              <li>
                <strong>Data held by Meta</strong> (User ID and purchase history) belongs to your Meta account. You can
                manage or delete it in your Meta account privacy settings or by deleting your Meta account, as
                described in the <MetaPolicyLink />. Refunds and billing are handled by Meta.
              </li>
            </ul>
            <p className="mt-3">
              <strong>Exceptions:</strong> we cannot delete records that Meta keeps as an independent controller
              (your account and purchase history), because we have no access to them; we will tell you how to ask
              Meta instead. If a law requires us to keep a record of your request, we keep only that record, for as
              long as the law requires, and delete everything else.
            </p>
          </section>

          <section>
            <h2 className={h2}>8. Security</h2>
            <p>
              Because the Game keeps its data in its private storage on your headset and we run no servers, there is
              no database of player data to breach. We never ask for your Meta login and never store access tokens or
              app secrets in a way others could read them. If you find a security problem in the Game, please report
              it to <Mail subject={`${GAME} - Security Report`} /> and we will fix it promptly.
            </p>
          </section>

          <section>
            <h2 className={h2}>9. Children</h2>
            <p>
              The Game is meant for players aged 13 and over, following Meta&apos;s account age requirements. We do
              not knowingly collect personal information from children, and the Game has no chat, social features or
              behavioral advertising. If a parent or guardian believes their child sent us personal information (for
              example in a support email), contact us and we will delete it promptly.
            </p>
          </section>

          <section>
            <h2 className={h2}>10. Legal Basis (GDPR / UK GDPR)</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                User ID, entitlement and purchases are processed to deliver the Game and the
                add-ons you buy (performance of a contract, Art. 6(1)(b) GDPR). Meta also processes them as an
                independent controller under its own terms.
              </li>
              <li>
                Support emails are handled based on our legitimate interest in helping you (Art. 6(1)(f) GDPR).
              </li>
            </ul>
            <p className="mt-3">
              You have the right to access, correct, delete or object to the processing of your data, and to complain
              to your local data protection authority.
            </p>
          </section>

          <section>
            <h2 className={h2}>11. California Privacy Rights (CCPA / CPRA)</h2>
            <p>
              We do not sell or share personal information, including for cross-context behavioral advertising, and we
              do not collect sensitive personal information. You may ask to access or delete your data as described in
              Section 7, and we will not treat you differently for doing so.
            </p>
          </section>

          <section>
            <h2 className={h2}>12. Changes to This Policy</h2>
            <p>
              If the Game starts handling data differently, we will update this page and its &quot;Last updated&quot;
              date before the change ships, and describe important changes in the Game&apos;s store listing.
            </p>
          </section>

          <section>
            <h2 className={h2}>13. Contact</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Game:</strong> {GAME}
              </li>
              <li>
                <strong>Developer:</strong> ExpertGamers (Abdullah Arif, Pakistan)
              </li>
              <li>
                <strong>Email:</strong> <Mail />
              </li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
};

export const PICKLEBALL: ChampionsGame = {
  game: 'Pickleball Champions VR',
  sport: 'pickleball',
  gearVerb: 'paddle',
  gearPack: 'Paddles & Balls Pack (paddle and ball skins)',
  places: 'Beach Sunset, Lakeside Cabin, City Rooftop and Zen Garden',
  mrThing: 'the court',
  settings: 'serve rules, paddle grip angle and offset',
  updated: 'January 2, 2027',
};

export const TENNIS: ChampionsGame = {
  game: 'Tennis Champions VR',
  sport: 'tennis',
  gearVerb: 'racket',
  gearPack: 'Rackets & Balls Pack (racket and ball skins)',
  places: 'Beach Club, Lakeside, Grass Lawn and Night Rooftop',
  mrThing: 'the court',
  settings: 'serve assist, racket grip angle and offset',
  updated: 'January 2, 2027',
};

export const BADMINTON: ChampionsGame = {
  game: 'Badminton Champions VR',
  sport: 'badminton',
  gearVerb: 'racket',
  gearPack: 'Rackets & Shuttles Pack (racket and shuttlecock skins)',
  places: 'Beach Party, Lakeside, Garden Court and Night Rooftop',
  mrThing: 'the court',
  settings: 'serve assist, racket grip angle and offset',
  updated: 'January 2, 2027',
};

export const FOOSBALL: ChampionsGame = {
  game: 'Foosball Champions VR',
  sport: 'foosball',
  gearVerb: 'rods',
  gearPack: 'Teams & Balls Pack (team kits and ball skins)',
  places: 'Beach Shack, Retro Arcade, Championship Arena and Rooftop Lounge',
  mrThing: 'the foosball table',
  settings: 'seated table height and rod sensitivity',
  updated: 'January 2, 2027',
};

export default ChampionsPrivacyPolicy;
