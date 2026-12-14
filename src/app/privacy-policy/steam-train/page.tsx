import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Steam Train Privacy Policy",
  description: "Privacy policy for the Steam Train app.",
};

// Keep in sync with privacy-policy.html and PrivacyPolicy.swift in the Steam Train app.
const UPDATED = "December 13, 2026";

const SECTIONS: { title: string; text: React.ReactNode }[] = [
  {
    title: "The short version",
    text: "Steam Train does not collect, store or share any personal information about you or your child.",
  },
  {
    title: "What we collect",
    text: "Nothing. The game has no accounts, no ads, no tracking and no analytics. It never asks for a name, an email address, a location, photos, contacts or the camera.",
  },
  {
    title: "What stays on your device",
    text: "The game remembers the last train you built, and whether you have unlocked everything. This is saved only on your device, is never sent to us, and is removed when you delete the app.",
  },
  {
    title: "Purchases",
    text: "There is one optional purchase, which sits behind a question for grown-ups. Apple handles the payment under its own privacy policy. We never see your name, your card or your Apple Account.",
  },
  {
    title: "Children",
    text: "Steam Train is made for young children, so we keep it simple: we do not knowingly collect any information from anyone, of any age.",
  },
  {
    title: "Changes",
    text: "If this policy ever changes, the new version will appear here and in the app, with a new date at the top.",
  },
  {
    title: "Contact",
    text: (
      <>
        Questions? Reach Trevor Pennington at{" "}
        <Link
          href="/"
          className="underline underline-offset-2 hover:opacity-70 transition-opacity"
        >
          www.trevorpennington.com
        </Link>
        .
      </>
    ),
  },
];

export default function SteamTrainPrivacyPolicy() {
  return (
    <main className="mx-auto max-w-[650px] px-7 py-16 font-sans text-stone-700 dark:text-stone-100">
      <h1 className="text-3xl font-black uppercase">
        Steam Train Privacy Policy
      </h1>
      <p className="mt-2 font-mono text-xs text-stone-500 dark:text-stone-300">
        Updated {UPDATED}
      </p>
      {SECTIONS.map(({ title, text }) => (
        <section key={title} className="mt-8">
          <h2 className="text-lg font-black uppercase">{title}</h2>
          <p className="mt-1 leading-relaxed">{text}</p>
        </section>
      ))}
    </main>
  );
}
