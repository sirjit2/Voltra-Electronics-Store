import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { popularProducts } from "../catalog";
import { priceNote } from "../data";
import ProductGrid from "./ProductGrid";
import Reveal from "./Reveal";

export default function Products({ onAdd }) {
  return (
    <section
      id="products"
      className="rounded-[2.5rem] bg-paper py-16 text-ink sm:py-32"
    >
      <div className="wrap">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.2em] text-ink/50 uppercase">
            The lineup
          </p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-semibold sm:text-6xl">
            Popular <span className="text-ink/35">picks.</span>
          </h2>
        </Reveal>

        <ProductGrid items={popularProducts.slice(0, 8)} onAdd={onAdd} swipe />

        <div className="mt-12 text-center">
          <Link
            to="/popular"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-bold text-white transition hover:gap-4"
          >
            View our popular products <ArrowRight className="size-4" />
          </Link>
          <p className="mt-6 text-xs text-ink/50">{priceNote}</p>
        </div>
      </div>
    </section>
  );
}
