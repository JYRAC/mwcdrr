import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "第1回模擬国連防災世界会議（MWCDRR）へのお問い合わせフォーム。参加、協賛・後援、取材、その他大会に関するご相談を受け付けています。",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
      <p className="label">CONTACT</p>
      <h1 className="mt-4 font-jp text-3xl font-bold text-white md:text-4xl">お問い合わせ</h1>
      <p className="mt-6 max-w-2xl text-sm leading-jp text-halo/70">
        大会への参加、協賛・後援・共催、取材、その他MWCDRRに関するご相談は、こちらのフォームからお送りください。
        内容を確認のうえ、実行委員会よりご連絡いたします。
      </p>

      <div className="relative mt-12 overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-royal/30 via-deep/50 to-abyss/80 p-2 shadow-[0_40px_120px_-50px_rgba(76,29,149,0.9)] md:p-3">
        <span
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet/10 blur-3xl"
        />
        <iframe
          src={siteConfig.contactFormEmbedUrl}
          title="MWCDRR お問い合わせフォーム"
          loading="lazy"
          className="relative block h-[2700px] w-full rounded-[1.25rem] border-0 bg-white md:h-[2500px]"
        />
      </div>

      <p className="mt-8 text-xs leading-jp text-white/40">
        フォームが表示・送信できない場合は
        <a
          href={siteConfig.contactFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-violet-soft underline decoration-violet-soft/40 underline-offset-4 hover:text-white"
        >
          Googleフォームを直接開く
        </a>
        か、
        <a
          href={`mailto:${siteConfig.email}`}
          className="text-violet-soft underline decoration-violet-soft/40 underline-offset-4 hover:text-white"
        >
          {siteConfig.email}
        </a>
        までご連絡ください。送信いただいた情報の取り扱いは
        <a
          href="/privacy"
          className="text-violet-soft underline decoration-violet-soft/40 underline-offset-4 hover:text-white"
        >
          プライバシーポリシー
        </a>
        をご確認ください。
      </p>

      <a
        href="/#contact"
        className="mt-14 inline-flex rounded-full border border-white/20 px-6 py-3 font-display text-[0.68rem] tracking-[0.2em] text-white/80 transition-colors hover:border-violet-soft/60 hover:text-white"
      >
        BACK TO TOP
      </a>
    </div>
  );
}
