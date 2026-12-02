import Reveal from "@/components/ui/Reveal";
import { messageData } from "@/data/message";

/**
 * SPECIAL MESSAGE（水鳥真美さんからの応援メッセージ）。
 * 支持・応援の文脈に合わせて、番号付きセクションには組み込まず
 * Partners の後ろに置く特設枠にしています（既存の通し番号は崩しません）。
 * 英語を大きく正文として見せ、日本語は対訳として小さく添えます。
 */
export default function Message() {
  const { paragraphsEn, paragraphsJa } = messageData;
  const lead = paragraphsEn.slice(0, -1);
  const closing = paragraphsEn[paragraphsEn.length - 1];

  return (
    <section id="message" className="relative scroll-mt-20 bg-gradient-to-b from-white/[0.02] to-transparent py-20 md:py-32">
      <div className="mx-auto w-full max-w-content px-6 md:px-10">
        <Reveal y={0}>
          <div className="mb-10 flex items-center gap-4 md:mb-14">
            <h2 id="message-eyebrow" className="label whitespace-nowrap">
              Special Message
            </h2>
            <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
            <span className="font-jp text-xs tracking-[0.18em] text-white/35">応援メッセージ</span>
          </div>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-[0.32fr_1fr] md:gap-16">
          <Reveal>
            <div>
              <span aria-hidden className="font-display text-6xl font-light leading-none text-gold md:text-7xl">
                &ldquo;
              </span>
              <p className="mt-6 font-display text-[0.65rem] font-medium uppercase leading-loose tracking-[0.24em] text-violet-soft/70">
                Former Special Representative
                <br />
                of the UN Secretary-General
                <br />
                for Disaster Risk Reduction
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="space-y-6 text-pretty text-base leading-[1.95] text-halo/85 md:text-[1.3rem] md:leading-[1.9]">
                {lead.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
                <p className="font-medium text-white md:text-[1.45rem]">{closing}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10">
                <div className="space-y-4 text-pretty text-sm leading-jp text-halo/55">
                  {paragraphsJa.map((paragraph) => (
                    <p key={paragraph.slice(0, 16)}>{paragraph}</p>
                  ))}
                </div>
                <p className="mt-5 text-xs leading-relaxed text-white/35">{messageData.translationCredit}</p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <footer className="mt-12 border-t border-white/10 pt-8">
                <p className="font-display text-2xl font-medium tracking-[0.04em] text-white md:text-3xl">
                  {messageData.nameEn}
                  <span className="ml-4 font-jp text-base font-bold text-halo/70 md:text-lg">
                    {messageData.nameJa}
                  </span>
                </p>
                <ul className="mt-3 space-y-1">
                  {messageData.titlesEn.map((title) => (
                    <li key={title} className="text-sm leading-relaxed text-white/45">
                      {title}
                    </li>
                  ))}
                </ul>
              </footer>
            </Reveal>

            {messageData.photo && (
              <Reveal delay={0.2}>
                <figure className="mt-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={messageData.photo}
                    alt={messageData.photoCaption}
                    width={1024}
                    height={682}
                    loading="lazy"
                    className="aspect-[1024/682] w-full rounded-2xl border border-white/10 object-cover shadow-[0_24px_60px_-30px_rgba(76,29,149,0.8)]"
                  />
                  <figcaption className="mt-3 text-xs leading-relaxed text-white/40">
                    {messageData.photoCaption}
                  </figcaption>
                </figure>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
