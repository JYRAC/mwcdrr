import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { siteConfig } from "@/data/site";

const channels = [
  { labelEn: "INSTAGRAM", value: siteConfig.instagram, href: siteConfig.instagramUrl, external: true, logo: null },
  { labelEn: "MAIL", value: siteConfig.email, href: `mailto:${siteConfig.email}`, external: false, logo: null },
  {
    labelEn: "ORGANIZER",
    value: siteConfig.organizer,
    href: siteConfig.organizerUrl,
    external: true,
    logo: "/logo/jyrac-logo-white.png",
  },
];

export default function Contact() {
  return (
    <Section id="contact" eyebrow="CONTACT" index="12">
      <Reveal>
        <p className="font-display text-3xl font-extralight leading-tight tracking-[0.08em] text-white md:text-5xl">
          Think globally.
          <br />
          Prepare together.
        </p>
      </Reveal>

      <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
        {channels.map((channel, i) => (
          <Reveal as="li" key={channel.labelEn} delay={i * 0.07}>
            <a
              href={channel.href}
              {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="glass glass-hover flex h-full flex-col justify-between gap-6 p-7"
            >
              <span className="font-display text-[0.62rem] tracking-[0.24em] text-violet-soft/70">
                {channel.labelEn}
              </span>
              <span className="flex items-center gap-4">
                {channel.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={channel.logo}
                    alt=""
                    width={420}
                    height={290}
                    loading="lazy"
                    decoding="async"
                    className="h-10 w-auto shrink-0 opacity-85"
                  />
                )}
                <span className="text-sm leading-relaxed text-white">{channel.value}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>

      <Reveal delay={0.1}>
        <a
          href="/contact"
          className="group mt-6 flex flex-col gap-5 rounded-3xl border border-gold/30 bg-gradient-to-br from-royal/30 via-deep/50 to-abyss/80 p-8 transition-colors duration-500 hover:border-gold/60 md:flex-row md:items-center md:justify-between md:p-10"
        >
          <span>
            <span className="font-display text-[0.62rem] tracking-[0.24em] text-gold">
              CONTACT FORM
            </span>
            <span className="mt-3 block font-jp text-xl font-bold text-white md:text-2xl">
              お問い合わせフォーム
            </span>
            <span className="mt-2 block text-sm leading-jp text-halo/65">
              参加、協賛・後援・共催、取材など、大会に関するご相談はこちらからお送りください。
            </span>
          </span>
          <span className="inline-flex shrink-0 justify-center rounded-full bg-gold px-7 py-3.5 font-display text-[0.68rem] font-semibold tracking-[0.2em] text-ink transition-all duration-300 group-hover:bg-white group-hover:shadow-[0_0_35px_rgba(242,203,106,0.35)]">
            OPEN FORM
          </span>
        </a>
      </Reveal>
    </Section>
  );
}
