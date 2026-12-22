import Reveal from "@/components/ui/Reveal";
import { messagesData, type SupportMessage } from "@/data/message";

/**
 * SPECIAL MESSAGE（応援メッセージ）。
 * 支持・応援の文脈に合わせて、番号付きセクションには組み込まず
 * Partners の後ろに置く特設枠にしています（既存の通し番号は崩しません）。
 * 英語正文は大きく見せ、日本語は対訳として小さく添えます。
 * 日本語正文の場合は日本語を大きく表示します。
 */
function MessageArticle({ message }: { message: SupportMessage }) {
  const primary = message.paragraphsEn ?? message.paragraphsJaMain ?? [];
  const isJapaneseMain = !message.paragraphsEn && !!message.paragraphsJaMain;
  const lead = primary.slice(0, -1);
  const closing = primary[primary.length - 1];

  return (
    <article id={`message-${message.id}`} className="grid gap-10 md:grid-cols-[0.32fr_1fr] md:gap-16">
      <Reveal>
        <div>
          <span aria-hidden className="font-display text-6xl font-light leading-none text-gold md:text-7xl">
            &ldquo;
          </span>
          <p className="mt-6 font-display text-[0.65rem] font-medium uppercase leading-loose tracking-[0.24em] text-violet-soft/70">
            {message.labelEn.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          {message.photo && message.photoPosition === "side" && (
            <figure className="mt-8 max-w-[280px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={message.photo}
                alt={`${message.nameJa}（${message.titlesEn[0] ?? ""}）`}
                width={1000}
                height={1500}
                loading="lazy"
                className="aspect-[2/3] w-full rounded-2xl border border-white/10 object-cover shadow-[0_24px_60px_-30px_rgba(76,29,149,0.8)]"
              />
              {message.photoCaption && (
                <figcaption className="mt-3 text-xs leading-relaxed text-white/40">
                  {message.photoCaption}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </Reveal>

      <div>
        <Reveal>
          <div
            className={
              isJapaneseMain
                ? "space-y-6 text-pretty font-jp text-base leading-[2] text-halo/85 md:text-[1.08rem] md:leading-[2]"
                : "space-y-6 text-pretty text-base leading-[1.95] text-halo/85 md:text-[1.3rem] md:leading-[1.9]"
            }
          >
            {lead.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <p className={isJapaneseMain ? "font-medium text-white" : "font-medium text-white md:text-[1.45rem]"}>
              {closing}
            </p>
          </div>
        </Reveal>

        {message.paragraphsJa && (
          <Reveal delay={0.1}>
            <div className="mt-10">
              <div className="space-y-4 text-pretty text-sm leading-jp text-halo/55">
                {message.paragraphsJa.map((paragraph) => (
                  <p key={paragraph.slice(0, 16)}>{paragraph}</p>
                ))}
              </div>
              {message.translationCredit && (
                <p className="mt-5 text-xs leading-relaxed text-white/35">{message.translationCredit}</p>
              )}
            </div>
          </Reveal>
        )}

        <Reveal delay={0.15}>
          <footer className="mt-12 border-t border-white/10 pt-8">
            {message.signature ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={message.signature}
                  alt={`${message.nameJa} 署名`}
                  width={1600}
                  height={250}
                  loading="lazy"
                  className="h-14 w-auto max-w-full md:h-16"
                />
                <p className="mt-4 text-sm leading-relaxed text-white/45">
                  {message.nameEn}
                  <span className="mx-2 text-white/25">/</span>
                  {message.titlesEn.join(" / ")}
                </p>
              </>
            ) : (
              <>
                <p className="font-display text-2xl font-medium tracking-[0.04em] text-white md:text-3xl">
                  {message.nameEn}
                  <span className="ml-4 font-jp text-base font-bold text-halo/70 md:text-lg">
                    {message.nameJa}
                  </span>
                </p>
                <ul className="mt-3 space-y-1">
                  {message.titlesEn.map((title) => (
                    <li key={title} className="text-sm leading-relaxed text-white/45">
                      {title}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </footer>
        </Reveal>

        {message.photo && message.photoPosition !== "side" && (
          <Reveal delay={0.2}>
            <figure className="mt-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={message.photo}
                alt={message.photoCaption ?? message.nameJa}
                width={1024}
                height={682}
                loading="lazy"
                className="aspect-[1024/682] w-full rounded-2xl border border-white/10 object-cover shadow-[0_24px_60px_-30px_rgba(76,29,149,0.8)]"
              />
              {message.photoCaption && (
                <figcaption className="mt-3 text-xs leading-relaxed text-white/40">
                  {message.photoCaption}
                </figcaption>
              )}
            </figure>
          </Reveal>
        )}
      </div>
    </article>
  );
}

export default function Message() {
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

        {messagesData.map((message, i) => (
          <div key={message.id} className={i > 0 ? "mt-24 border-t border-white/[0.07] pt-24 md:mt-32 md:pt-32" : undefined}>
            <MessageArticle message={message} />
          </div>
        ))}
      </div>
    </section>
  );
}
