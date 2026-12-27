import React, { useEffect } from 'react';

const link =
  'text-primary-700 underline decoration-primary-400 underline-offset-2 hover:text-primary-900 dark:text-primary-300 dark:hover:text-primary-200';
const h2 = 'mb-3 text-2xl font-semibold text-gray-900 dark:text-white';
const h3 = 'mb-2 mt-5 text-lg font-semibold text-gray-900 dark:text-white';
const EMAIL = 'loopdotstudios@gmail.com';
const GAME = 'Im Barber Cut & Shave';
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

/** Privacy policy for Im Barber Cut & Shave (Meta Quest). Reached by direct link only (no navigation entry). */
const ImBarberPrivacyPolicy: React.FC = () => {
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
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Last updated: December 27, 2026</p>
        </header>

        <div className="space-y-10 leading-7">
          <section>
            <h2 className={h2}>1. Who We Are</h2>
            <p>
              {GAME} (&quot;the Game&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is a single-player
              virtual reality and mixed reality barber shop game for Meta Quest headsets, made by ExpertGamers, the game
              studio of Abdullah Arif (Pakistan). Abdullah Arif is the data controller (under the EU General Data Protection Regulation (GDPR) and similar laws) for the
              limited data described in this Policy.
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
              features such as Space Setup), which are governed by the <MetaPolicyLink />.
            </p>
          </section>

          <section>
            <h2 className={h2}>3. Data Stored on Your Headset Only</h2>
            <p>The Game saves the following in its private app storage on your headset. None of it is uploaded to us.</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong>Progress:</strong> coins, stars, customers served, best results, achievements unlocked, the
                in-game review wall, which customers you have met, and shop items bought with in-game coins.
              </li>
              <li>
                <strong>Settings:</strong> volume, comfort options (seated mode, height offset, left-handed mode),
                gameplay options and whether mixed reality mode is on.
              </li>
              <li>
                <strong>In-game photos:</strong> the before-and-after photos you take with the in-game camera. They are
                pictures of the virtual customers rendered by the Game, never images from the headset&apos;s real-world
                cameras. They are saved as image files (the newest 60 are kept) and shown on the in-game photo wall.
              </li>
              <li>
                <strong>Owned add-ons cache:</strong> a list of the customer packs your account owns, so they work
                offline. It contains no User ID.
              </li>
            </ul>
            <p className="mt-3">
              The Game does not ask you to create an account and does not collect your name, email address, contacts,
              location, or payment details.
            </p>
          </section>

          <section>
            <h2 className={h2}>4. Hands, Headset and Room (Mixed Reality)</h2>
            <h3 className={h3}>A. Hand tracking and controllers</h3>
            <p>
              You can cut hair with your hands (com.oculus.permission.HAND_TRACKING) or with controllers. Hand pose
              and controller data are read in real time on the headset to move your hands and tools. They are never
              recorded, stored, or transmitted.
            </p>
            <h3 className={h3}>B. Room data and passthrough (optional mixed reality mode)</h3>
            <p>
              If you turn on mixed reality mode, the Game shows your room through passthrough and asks for permission
              to use your Space Setup room data (com.oculus.permission.USE_SCENE). It reads the layout of your floor,
              walls and furniture on the headset only, to stand the barber station in a free spot and keep customers
              out of the walls. The passthrough image is composed by Meta Horizon OS; the Game cannot see, capture or
              save it. Room data is used while the mode is on, is never saved by the Game, and is never sent to us or
              anyone else. You can refuse the permission and still play the full game in the virtual shop.
            </p>
          </section>

          <section>
            <h2 className={h2}>5. Meta Platform Features: User ID, In-App Purchases and Achievements</h2>
            <p>
              The Game uses these Meta platform features under Meta&apos;s Developer Data Use Policy. It does not use
              friends lists, presence, leaderboards, cloud saves, voice chat, avatars or age-category data.
            </p>

            <h3 className={h3}>A. Data processed</h3>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Meta User ID:</strong> the ID Meta assigns to your account for this Game. The Game does not
                read your display name, profile picture, email address or friends.
              </li>
              <li>
                <strong>Entitlement result:</strong> a yes/no answer from Meta saying whether your account owns the
                Game.
              </li>
              <li>
                <strong>In-app purchase data:</strong> which add-ons your account owns (the add-on SKU, Meta&apos;s
                purchase ID and purchase time) and each add-on&apos;s store details (name, description, localized
                price) for the in-game shop. The add-ons are two optional customer packs.
              </li>
              <li>
                <strong>Achievements:</strong> which of the Game&apos;s achievements you have unlocked and your
                progress toward them.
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
                <strong>Selling and unlocking add-ons:</strong> to open Meta checkout when you choose to buy a
                customer pack, to read which packs you own, and to unlock their customers in the Game.
              </li>
              <li>
                <strong>Restoring purchases:</strong> purchases belong to your Meta account, so they are restored
                automatically on any headset where you sign in, including after reinstalling.
              </li>
              <li>
                <strong>Achievements:</strong> to show the achievements you earn on your Meta profile. Achievements you
                earned offline are sent again the next time the Game starts.
              </li>
            </ul>
            <p className="mt-3">
              This data is used for nothing else: not for advertising, analytics, profiling or tracking, and it is
              never sold or shared with third parties.
            </p>

            <h3 className={h3}>C. Where it is kept and for how long</h3>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                The Game handles your User ID only on your headset and only while it is running, to talk to Meta&apos;s
                services. It does not write the User ID to its save file.
              </li>
              <li>
                We (the developer) run no servers. We do not copy, log or store your User ID, purchases or achievements
                anywhere.
              </li>
              <li>
                Purchase and achievement records are kept by Meta as part of your Meta account, under the{' '}
                <MetaPolicyLink />. The sales reports Meta gives us show totals and do not identify you.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>6. Sharing Photos (Only When You Choose To)</h2>
            <p>
              If you press Share on one of your in-game photos, the Game places that one photo in a postcard frame
              (the Game's logo and name), saves the postcard to the Pictures/ImBarber folder on your headset, and hands
              it to the Android share sheet, where you pick where it goes. The Game does not send it anywhere itself, and
              we do not receive it. What happens next is governed by the app or person you share it with. Sharing is never
              required and is never rewarded in the Game.
            </p>
          </section>

          <section>
            <h2 className={h2}>7. No Ads, Analytics or Third-Party SDKs</h2>
            <p>
              The Game contains no advertising, no advertising ID, no tracking pixels and no third-party analytics or
              crash-reporting services (such as Google Analytics, Firebase or Unity Analytics). The only online
              services it talks to are Meta&apos;s, as described in Section 5.
            </p>
          </section>

          <section>
            <h2 className={h2}>8. How to Delete Your Data</h2>
            <p>
              Every player can ask for their data to be deleted, wherever they live and whatever their age. Deletion
              is always free of charge, and you do not need to explain why.
            </p>
            <ul className="mt-3 list-disc space-y-3 pl-6">
              <li>
                <strong>Ask us to delete your data:</strong> email <Mail subject="Im Barber - Delete My Data" /> with
                the subject &quot;Im Barber - Delete My Data&quot;. You do not need to send your User ID. We will delete
                anything we hold about you (in practice, only support emails) and confirm within 30 days, with steps
                to remove the data Meta holds.
              </li>
              <li>
                <strong>Delete data on your headset:</strong> uninstall the Game. This deletes your progress, settings,
                photos and the owned add-ons cache immediately. Postcards you shared stay in the headset's
                Pictures/ImBarber folder until you delete them there, and photos you shared with other apps are kept by
                those apps.
              </li>
              <li>
                <strong>Data held by Meta</strong> (User ID, purchase history, achievements) belongs to your Meta
                account. You can manage or delete it in your Meta account privacy settings or by deleting your Meta
                account, as described in the <MetaPolicyLink />. Refunds and billing are handled by Meta.
              </li>
            </ul>
            <p className="mt-3">
              <strong>Exceptions:</strong> we cannot delete records that Meta keeps as an independent controller
              (your account, purchase history and achievements), because we have no access to them; we will tell
              you how to ask Meta instead. If a law requires us to keep a record of your request, we keep only that
              record, for as long as the law requires, and delete everything else.
            </p>
          </section>

          <section>
            <h2 className={h2}>9. Security</h2>
            <p>
              Because the Game keeps its data in its private storage on your headset and we run no servers, there is
              no database of player data to breach. We never ask for your Meta login and never store access tokens or
              app secrets in a way others could read them. If you find a security problem in the Game, please report it
              to <Mail subject="Im Barber - Security Report" /> and we will fix it promptly.
            </p>
          </section>

          <section>
            <h2 className={h2}>10. Children</h2>
            <p>
              The Game is meant for players aged 13 and over, following Meta&apos;s account age requirements. We do
              not knowingly collect personal information from children, and the Game has no chat, social features or
              behavioral advertising. If a parent or guardian believes their child sent us personal information (for
              example in a support email), contact us and we will delete it promptly.
            </p>
          </section>

          <section>
            <h2 className={h2}>11. Legal Basis (GDPR / UK GDPR)</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                User ID, entitlement, purchases and achievements are processed to deliver the Game and the add-ons you
                buy (performance of a contract, Art. 6(1)(b) GDPR). Meta also processes them as an independent
                controller under its own terms.
              </li>
              <li>
                Room data for mixed reality mode is processed only with your permission (consent, Art. 6(1)(a) GDPR),
                which you can withdraw in the headset settings at any time.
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
            <h2 className={h2}>12. California Privacy Rights (CCPA / CPRA)</h2>
            <p>
              We do not sell or share personal information, including for cross-context behavioral advertising, and we
              do not collect sensitive personal information. You may ask to access or delete your data as described in
              Section 8, and we will not treat you differently for doing so.
            </p>
          </section>

          <section>
            <h2 className={h2}>13. Changes to This Policy</h2>
            <p>
              If the Game starts handling data differently, we will update this page and its &quot;Last updated&quot;
              date before the change ships, and describe important changes in the Game&apos;s store listing.
            </p>
          </section>

          <section>
            <h2 className={h2}>14. Contact</h2>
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

export default ImBarberPrivacyPolicy;
