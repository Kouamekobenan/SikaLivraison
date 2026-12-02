"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { PageShell } from "../components/layout/page-shell";
import {
  CATEGORIES,
  Category,
  mergeCategoriesWithLocalAssets,
} from "../config/categories";
import { siteConfig } from "../config/site";
import { catalogApi } from "../lib/api/client";
import {
  ArrowRight,
  Search,
  MessageCircle,
} from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [trackingInput, setTrackingInput] = React.useState("");
  const [categories, setCategories] = React.useState<Category[]>(CATEGORIES);

  React.useEffect(() => {
    catalogApi
      .listCategories()
      .then((res) => {
        setCategories(mergeCategoriesWithLocalAssets(res));
      })
      .catch(() => {});
  }, []);

  const garesCategory =
    categories.find((c) => c.slug === "gares") ||
    CATEGORIES.find((c) => c.slug === "gares");
  const garesPrice = garesCategory?.basePrice ?? 1500;
  const minPrice =
    categories.length > 0
      ? Math.min(...categories.map((c) => c.basePrice))
      : 1000;

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingInput.trim()) {
      router.push(`/suivi/${encodeURIComponent(trackingInput.trim())}`);
    } else {
      router.push(`/suivi/SIKA-8241`);
    }
  };

  return (
    <PageShell>
      <div className="w-full overflow-x-hidden pb-20 md:pb-12">
        {/* 1. HERO */}
        <section className="relative px-0 md:px-4 pt-0 md:pt-8 pb-6 sm:pb-12">
          <div className="w-full max-w-5xl mx-auto md:px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
              {/* Bannière photo : plein écran gauche-droite sur mobile, carte sobre sur desktop */}
              <div className="lg:col-span-5 order-1 lg:order-2 w-full">
                <div className="relative w-full md:mx-auto md:max-w-sm md:rounded-3xl overflow-hidden bg-neutral-900 md:shadow-xl">
                  <div className="relative aspect-[4/3] sm:aspect-[4/4] lg:aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src="/images/sika-livraison-hero.jpg"
                      alt="Livreur Sika Livraison à moto à Daloa"
                      fill
                      className="object-cover object-top"
                      priority
                      sizes="(max-width: 768px) 100vw, 420px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Texte principal & actions directes */}
              <div className="lg:col-span-7 order-2 lg:order-1 px-4 md:px-0 flex flex-col items-start text-left space-y-3.5">
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#121115] tracking-tight leading-[1.12]">
                  Livraison express à moto à Daloa
                </h1>

                <p className="text-sm sm:text-base text-[#4A463D] max-w-md leading-snug">
                  Colis, repas, pharmacie et retraits en gare routière. Course dès{" "}
                  {minPrice.toLocaleString()} FCFA.
                </p>

                <div className="flex flex-row gap-2.5 w-full sm:w-auto pt-1">
                  <Link href="/commander" className="flex-1 sm:flex-initial">
                    <button className="liquid-red-button w-full sm:w-auto h-12 px-5 sm:px-6 rounded-xl text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer">
                      <span>Commander</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>

                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:w-auto"
                  >
                    <button className="h-12 px-4 sm:px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </button>
                  </a>
                </div>

                {/* Suivi rapide intégré sans surcharge */}
                <form
                  onSubmit={handleTrackSubmit}
                  className="flex gap-2 w-full max-w-md pt-2"
                >
                  <input
                    type="text"
                    placeholder="Suivre un colis (ex : SIKA-8241)"
                    value={trackingInput}
                    onChange={(e) => setTrackingInput(e.target.value)}
                    className="h-11 px-3.5 rounded-xl bg-white border border-[#E8DEC9] text-xs font-semibold text-[#121115] flex-1 focus:outline-none focus:border-[#E52E2D]"
                  />
                  <button
                    type="submit"
                    className="h-11 px-4 rounded-xl bg-[#121115] hover:bg-neutral-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition-colors"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Suivre</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SERVICES */}
        <section
          id="services"
          className="px-4 py-6 sm:py-10 bg-[#F4EDE2]/45 border-y border-[#E8DEC9]"
        >
          <div className="container max-w-5xl mx-auto">
            <div className="flex items-baseline justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-2xl font-black text-[#121115] tracking-tight">
                Nos services
              </h2>
              <span className="text-xs font-semibold text-[#7A7468]">
                Daloa & environs
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/commander?category=${cat.slug}`}
                  className="p-3.5 sm:p-5 rounded-2xl bg-white border border-[#E8DEC9] hover:border-[#E52E2D] hover:shadow-sm transition-all flex flex-col justify-between group text-left"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="relative w-14 h-14 sm:w-18 sm:h-18 shrink-0">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        className="object-contain transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 640px) 64px, 80px"
                      />
                    </div>
                    <span className="text-[11px] sm:text-xs font-extrabold text-[#7A7468] pt-1">
                      {cat.basePrice.toLocaleString()} F
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#121115] group-hover:text-[#E52E2D] transition-colors leading-snug">
                      {cat.name}
                    </h3>
                    <p className="hidden sm:block text-xs text-[#7A7468] line-clamp-2 mt-1 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. RETRAIT EN GARE (Compact) */}
        <section id="gares" className="px-4 py-6 sm:py-10">
          <div className="container max-w-5xl mx-auto">
            <div className="rounded-2xl bg-white border border-[#E8DEC9] p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 text-left">
                <h3 className="text-base sm:text-lg font-black text-[#121115]">
                  Colis arrivé en gare routière ?
                </h3>
                <p className="text-xs sm:text-sm text-[#4A463D]">
                  Retrait express aux gares UTB, SBTA, CTE et CKS avec votre bordereau.
                </p>
              </div>

              <Link href="/commander?category=gares" className="w-full sm:w-auto shrink-0">
                <button className="liquid-red-button w-full sm:w-auto h-11 px-5 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer">
                  <span>Demander un retrait ({garesPrice.toLocaleString()} F)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
