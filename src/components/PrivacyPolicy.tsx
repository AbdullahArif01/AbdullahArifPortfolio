import React from 'react';

const externalLinkClass =
  'text-primary-700 underline decoration-primary-400 underline-offset-2 hover:text-primary-900 dark:text-primary-300 dark:hover:text-primary-200';

const PrivacyPolicy: React.FC = () => (
  <article className="bg-white px-4 py-16 text-gray-800 dark:bg-gray-900 dark:text-gray-200 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-4xl">
      <header className="mb-12 border-b border-gray-200 pb-8 dark:border-gray-700">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
          ExpertGamers
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-xl font-medium text-gray-600 dark:text-gray-300">TinyTopple MR</p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Last updated: December 25, 2026</p>
      </header>

      <div className="space-y-10 leading-7">
        <section>
          <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">1. Who We Are</h2>
          <p>
            TinyTopple MR (&quot;the Game&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is an
            immersive Mixed Reality (MR) tabletop physics puzzle experience developed for the Meta
            Horizon platform (Meta Quest headsets). We act as the data controller for the purposes
            of the EU General Data Protection Regulation (GDPR) and other applicable privacy
            regulations with respect to any personal data described in this Policy.
          </p>
          <p className="mt-3">
            Contact for privacy inquiries and data requests:{' '}
            <a className={externalLinkClass} href="mailto:loopdotstudios@gmail.com">
              loopdotstudios@gmail.com
            </a>
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">
            2. Scope of This Policy
          </h2>
          <p>
            This Policy explains how data is handled when you play TinyTopple MR on Meta Quest
            devices (including Meta Quest 2, Quest 3, Quest 3S, and Quest Pro). It covers:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>What data the Game itself accesses, processes, or stores.</li>
            <li>
              How Mixed Reality (MR) sensor data, such as Hand Tracking and Spatial Scene Data
              (Passthrough), is handled.
            </li>
            <li>
              How the Game uses the Meta Platform SDK for two features only: the entitlement
              check (does your account own the Game) and optional in-app purchases (add-ons).
            </li>
            <li>What platforms (Meta Platforms, Inc.) collect on their own behalf.</li>
          </ul>
          <p className="mt-3">
            This Policy does not govern the independent practices of Meta Platforms, Inc., which
            are governed by the{' '}
            <a
              className={externalLinkClass}
              href="https://www.meta.com/legal/quest/privacy-policy/"
              target="_blank"
              rel="noreferrer"
            >
              Meta Privacy Policy
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">
            3. Information the Game Itself Collects
          </h2>
          <p>By design, TinyTopple MR prioritizes player privacy:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>No Separate Accounts:</strong> We do not require registration, login
              credentials, usernames, or passwords.
            </li>
            <li>
              <strong>No Third-Party Analytics or Ads:</strong> We do not embed third-party
              advertising SDKs, tracking pixels, or external analytics frameworks (such as Google
              Analytics, Unity Analytics, or Firebase).
            </li>
            <li>
              <strong>No Social or Voice Data:</strong> The game is a single-player experience with
              no online matchmaking, text chat, or voice communications.
            </li>
            <li>
              <strong>Local Device Storage:</strong> All level progression, stars earned, high
              scores, and audio/comfort settings are saved locally on your headset device.
            </li>
            <li>
              <strong>Room Decor Placement:</strong> When you place decorations, pets, or toys in your
              room, the Game saves their positions on your headset so they appear in the same place
              next time. These positions are stored only on your device (using Meta Quest spatial
              anchors and the Game&apos;s local save file) and are never uploaded to us. Removing an
              item or uninstalling the Game deletes them.
            </li>
          </ul>
          <p className="mt-3">
            We do not operate external private servers that collect, store, or profile your personal
            data.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">
            4. Mixed Reality Sensors: Hand Tracking and Scene Data
          </h2>
          <p>
            Because TinyTopple MR is a Mixed Reality tabletop game, it utilizes device permissions
            strictly for local gameplay mechanics:
          </p>
          <h3 className="mb-2 mt-5 text-lg font-semibold text-gray-900 dark:text-white">
            A. Hand Tracking (com.oculus.permission.HAND_TRACKING)
          </h3>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>How it works:</strong> The Game uses Meta Quest optical hand tracking to let
              you pinch the slingshot rubber band, aim, and tap the wrist menu with your bare hands.
            </li>
            <li>
              <strong>Data handling:</strong> Hand skeleton and gesture data are processed strictly
              on-device in real-time RAM. This data is never recorded, never stored on disk, and
              never transmitted over the internet to us or any third party.
            </li>
          </ul>
          <h3 className="mb-2 mt-5 text-lg font-semibold text-gray-900 dark:text-white">
            B. Spatial Scene Data and Passthrough (com.oculus.permission.USE_SCENE)
          </h3>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>How it works:</strong> The Game accesses spatial environment data to detect
              real-world horizontal surfaces (such as your desk, coffee table, or floor) so that the
              virtual floating island can be anchored stably in your room.
            </li>
            <li>
              <strong>Data handling:</strong> Passthrough camera feeds and room geometry are managed
              entirely at the Meta Horizon OS system level. The Game receives surface bounds only to
              place the play table and your decorations. No photos, video streams, or camera feeds
              are ever captured, saved, or transmitted. The only room-related data the Game keeps is
              the position of items you place yourself (see &quot;Room Decor Placement&quot; above),
              stored locally on your headset.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">
            5. Meta Platform Features: User ID and In-App Purchases
          </h2>
          <p>
            TinyTopple MR uses exactly two Meta Platform features, under Meta&apos;s Developer Data
            Use Policy: <strong>User ID</strong> and <strong>In-App Purchases (IAP)</strong>. The
            Game does not use cloud saves, achievements, leaderboards, friends lists, presence,
            or age-category data.
          </p>

          <h3 className="mb-2 mt-5 text-lg font-semibold text-gray-900 dark:text-white">
            A. Data collected
          </h3>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Meta User ID:</strong> the app-scoped ID Meta assigns to your account for
              this Game. The Game does not read your name, display name, profile picture, email
              address, friends, or date of birth.
            </li>
            <li>
              <strong>Entitlement result:</strong> a yes/no answer from Meta saying whether your
              account owns the Game.
            </li>
            <li>
              <strong>In-app purchase data:</strong> the list of add-ons your account owns (the
              add-on SKU, Meta&apos;s purchase ID, and purchase time), and the store details of
              each add-on (name, description, and localized price) so they can be shown in the
              in-game shop.
            </li>
          </ul>
          <p className="mt-3">
            We never receive or store payment card details, billing addresses, or any other
            payment information. Checkout runs entirely inside Meta&apos;s own purchase window.
          </p>

          <h3 className="mb-2 mt-5 text-lg font-semibold text-gray-900 dark:text-white">
            B. How the data is used
          </h3>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>To verify ownership:</strong> your User ID is used by the Meta platform to
              confirm that your account owns the Game when it starts.
            </li>
            <li>
              <strong>To sell and unlock add-ons:</strong> your User ID is used with the Meta IAP
              service to open checkout when you choose to buy an add-on, to read which add-ons you
              own, and to unlock those items in the Game.
            </li>
            <li>
              <strong>To restore purchases:</strong> because purchases are tied to your Meta
              account, they are restored automatically on any headset where you sign in.
            </li>
          </ul>
          <p className="mt-3">
            This data is used for nothing else. It is not used for advertising, analytics,
            profiling, or tracking, and it is never sold or shared with third parties.
          </p>

          <h3 className="mb-2 mt-5 text-lg font-semibold text-gray-900 dark:text-white">
            C. Where it is stored and for how long
          </h3>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              The Game processes your User ID and purchase list on your headset only while the Game
              is running. The Game keeps a local list of the add-on items you own on the headset
              so they work offline; this list contains no User ID and is deleted when you uninstall
              the Game.
            </li>
            <li>
              We (the developer) do not run any servers. We do not copy, log, or store your User
              ID or purchase data anywhere outside your headset.
            </li>
            <li>
              Purchase records are kept by Meta Platforms, Inc. as part of your Meta account, under
              the{' '}
              <a
                className={externalLinkClass}
                href="https://www.meta.com/legal/quest/privacy-policy/"
                target="_blank"
                rel="noreferrer"
              >
                Meta Privacy Policy
              </a>
              . Sales reports Meta provides to us contain totals per add-on and do not identify
              you.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">
            6. How to Request Deletion of Your Data
          </h2>
          <p>You can delete your data, or ask us to delete it, at any time:</p>
          <ul className="mt-3 list-disc space-y-3 pl-6">
            <li>
              <strong>Request deletion from us:</strong> email{' '}
              <a
                className={externalLinkClass}
                href="mailto:loopdotstudios@gmail.com?subject=TinyTopple%20MR%20-%20Delete%20My%20Data"
              >
                loopdotstudios@gmail.com
              </a>{' '}
              with the subject &quot;TinyTopple MR - Delete My Data&quot;. You do not need to send
              your User ID; your email is enough. We will delete any data we hold about you
              (including support emails) and confirm by email within 30 days. As described above,
              we do not store User IDs or purchase data on our side, so the confirmation will also
              tell you how to remove the data Meta holds.
            </li>
            <li>
              <strong>Delete data on your headset:</strong> uninstall TinyTopple MR from your Meta
              Quest library. This immediately deletes the local save file, the list of owned
              add-ons, and the positions of decorations you placed.
            </li>
            <li>
              <strong>Delete data held by Meta (User ID and purchase history):</strong> your User
              ID and purchase records belong to your Meta account. You can manage or delete them
              in your Meta account&apos;s privacy settings, or by deleting your Meta account, as
              described in the{' '}
              <a
                className={externalLinkClass}
                href="https://www.meta.com/legal/quest/privacy-policy/"
                target="_blank"
                rel="noreferrer"
              >
                Meta Privacy Policy
              </a>
              . Refund and billing questions are also handled by Meta.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">
            7. Children&apos;s and Mixed-Audience Privacy (COPPA and GDPR-K)
          </h2>
          <p>TinyTopple MR is designed for players age 13 and older:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>We do not knowingly collect personal contact information from children.</li>
            <li>We do not run behavioral advertising, profiling, or social chat features.</li>
            <li>
              We rely on Meta&apos;s account age requirements and parent-managed accounts for
              age-appropriate safety.
            </li>
          </ul>
          <p className="mt-3">
            If a parent or guardian believes their child has contacted us directly with personal
            information, please contact us immediately, and we will delete the correspondence
            promptly.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">
            8. Legal Basis for Processing (GDPR / UK GDPR)
          </h2>
          <p>Where applicable under European data protection laws:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              Direct support correspondence is processed based on your consent (Art. 6(1)(a) GDPR)
              or our legitimate interest in assisting users and troubleshooting technical issues
              (Art. 6(1)(f) GDPR).
            </li>
            <li>
              Your User ID and in-app purchase data are used to perform our contract with you
              (delivering the Game and the add-ons you buy, Art. 6(1)(b) GDPR). Entitlement checks
              and purchases are also processed by
              Meta Platforms, Inc. as an independent data controller under Meta&apos;s legal
              frameworks.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">
            9. California Privacy Rights (CCPA / CPRA)
          </h2>
          <p>If you are a California resident:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>No Sale or Sharing:</strong> We do not sell your personal information, nor do
              we share it for cross-context behavioral advertising.
            </li>
            <li>
              <strong>No Sensitive Personal Information:</strong> We do not collect or store precise
              geolocation, biometric identification templates, or government IDs.
            </li>
            <li>
              <strong>Your Rights:</strong> You have the right to request access to or deletion of
              any data we hold, as described in Section 6. Contact us at{' '}
              <a className={externalLinkClass} href="mailto:loopdotstudios@gmail.com">
                loopdotstudios@gmail.com
              </a>{' '}
              without fear of discrimination.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">10. Contact Us</h2>
          <p>
            If you have any questions, feedback, or data privacy requests regarding TinyTopple MR,
            please reach out to us:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>App Title:</strong> TinyTopple MR
            </li>
            <li>
              <strong>Developer / Studio:</strong> ExpertGamers
            </li>
            <li>
              <strong>Email:</strong>{' '}
              <a className={externalLinkClass} href="mailto:loopdotstudios@gmail.com">
                loopdotstudios@gmail.com
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </article>
);

export default PrivacyPolicy;
