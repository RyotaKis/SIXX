import { notFound } from "next/navigation";
import { getDictionary } from "@/data/dictionaries";
import { hasLocale } from "@/lib/i18n";
import { Nav } from "@/components/navigation/Nav";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Opening } from "@/components/home/Opening";
import { Manifesto } from "@/components/home/Manifesto";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <SmoothScroll />
      <Nav dict={dict.nav} lang={lang} />
      <main>
        <Opening dict={dict.opening} />
        <Manifesto dict={dict.manifesto} />

        {/* Prototype only: chapters 02–06 are not built yet. */}
        <section className="border-t border-stone px-6 py-32 md:px-10">
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">{dict.upcoming.note}</p>
            <ul className="mt-10 space-y-4 font-serif text-3xl text-muted md:text-5xl">
              {dict.upcoming.chapters.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
