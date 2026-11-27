import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative grid min-h-svh place-items-center overflow-hidden bg-foret px-[var(--gutter)] text-center text-ecume" data-nav-theme="dark">
      <div className="relative z-10">
        <p className="t-display text-[clamp(6rem,22vw,16rem)] text-soleil">404</p>
        <h1 className="t-title mt-2 text-[clamp(1.8rem,3.4vw,3rem)]">Cette page s&apos;est perdue dans les bolongs.</h1>
        <p className="t-lead mx-auto mt-4 max-w-[40ch] text-ecume/80">L&apos;adresse n&apos;existe pas ou a changé. Revenez à la source.</p>
        <Link href="/" className="btn btn-sun mt-10">Retour à l&apos;accueil</Link>
      </div>
      <Image src="/assets/images/textures/palmes.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" aria-hidden />
    </section>
  );
}
