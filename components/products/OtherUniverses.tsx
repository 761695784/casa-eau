import Image from "next/image";
import Link from "next/link";
import { productUniverses } from "@/data/navigation";

/** Liens vers les autres univers produits (fin de page produit). */
export function OtherUniverses({ current, title = "Continuer la dégustation" }: { current?: string; title?: string }) {
  const items = productUniverses.filter((u) => u.href !== current);
  return (
    <section className="bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="other-universes">
      <div className="shell">
        <h2 id="other-universes" className="t-display fs-2">{title}</h2>
        <ul className={`mt-10 grid gap-5 ${items.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {items.map((u) => (
            <li key={u.href}>
              <Link
                href={u.href}
                className="group relative flex h-full min-h-[300px] items-end overflow-hidden rounded-[28px_44px_30px_40px] bg-menthe p-7 transition-colors duration-300 hover:bg-bulle/60"
              >
                <Image
                  src={u.image}
                  alt=""
                  width={240}
                  height={700}
                  className="absolute bottom-[-6%] right-[6%] h-[96%] w-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 group-hover:rotate-2"
                />
                <span className="relative max-w-[60%]">
                  <span className="t-display block text-[clamp(1.8rem,2.6vw,2.6rem)]">{u.label}</span>
                  <span className="mt-2 block text-[0.98rem] text-foret/75">{u.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
