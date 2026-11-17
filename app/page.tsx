"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { PageShell } from "../components/layout/page-shell";
import { CATEGORIES } from "../config/categories";
import { siteConfig } from "../config/site";
import {
  Bike,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Search,
  MessageCircle,
  PackageCheck,
  UtensilsCrossed,
  HeartPulse,
  ShoppingCart,
  Bus,
  FileCheck,
  ChevronRight,
  Phone,
  Sparkles,
  MapPin,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  PackageCheck,
  UtensilsCrossed,
  HeartPulse,
  ShoppingCart,
  Bus,
  FileCheck,
};

export default function HomePage() {
  const router = useRouter();
  const [trackingInput, setTrackingInput] = React.useState("");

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
        
        {/* 1. TOP LIVE STATUS STRIP */}
        <div className="w-full bg-[#121115] text-white py-2 px-3 text-center border-b border-white/10">
          <div className="container max-w-5xl mx-auto flex items-center justify-between text-[11px] sm:text-xs">
            <div className="flex items-center gap-2 mx-auto sm:mx-0 font-bold">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-white/90">
                {siteConfig.statusMessage}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-3 text-white/70 font-semibold text-[11px]">
              <span>Daloa & environs</span>
              <span>•</span>
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="text-[#E52E2D] hover:underline flex items-center gap-1 font-bold"
              >
                <Phone className="w-3 h-3" />
                <span>{siteConfig.displayPhone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. HERO SECTION (Optimized for Mobile: Rider Image Top / Integrated) */}
        <section className="relative px-4 pt-4 sm:pt-10 pb-8 sm:pb-14">
          <div className="container max-w-5xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              
              {/* MOBILE: Visual Rider Card (Shows first on mobile, or side-by-side on desktop) */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="relative mx-auto max-w-[340px] sm:max-w-sm rounded-3xl overflow-hidden shadow-2xl border-2 border-white/80 bg-neutral-900 group">
                  
                  {/* Rider photo cropped properly for mobile hero */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-neutral-800 to-neutral-950">
                    <Image
                      src="/images/sika-livraison-hero.jpg"
                      alt="Livreur Sika Livraison à moto à Daloa"
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      priority
                      sizes="(max-width: 768px) 340px, 420px"
                    />
                    {/* Dark gradient for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                  </div>

                  {/* Top Floating Badge */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <div className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] sm:text-xs font-black text-[#E52E2D] shadow-md flex items-center gap-1.5">
                      <Bike className="w-3.5 h-3.5" />
                      <span>RAPIDE À MOTO</span>
                    </div>
                    <div className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold shadow-md">
                      DALOA 7J/7
                    </div>
                  </div>

                  {/* Bottom Integrated Reassurance in Card */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-2xl bg-white/95 backdrop-blur-md text-left shadow-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-black text-[#121115] tracking-tight">
                        SIKA LIVRAISON
                      </span>
                      <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        ~20 min chrono
                      </span>
                    </div>
                    <p className="text-[11px] text-[#7A7468] leading-tight">
                      Colis licites, nourriture, pharmacie et retraits en gare routière.
                    </p>
                  </div>

                </div>
              </div>

              {/* Pitch & CTAs */}
              <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
                
                {/* Location pill */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E52E2D]/10 text-[#E52E2D] text-[11px] sm:text-xs font-black uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Dans toute la ville de Daloa et environs</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#121115] tracking-tight leading-[1.15]">
                  Vos courses livrées à moto en temps record.
                </h1>

                {/* Slogan */}
                <p className="text-xs sm:text-sm text-[#4A463D] max-w-lg leading-relaxed">
                  &ldquo;Chez nous, l&apos;efficacité, la rapidité et la confiance font la différence.&rdquo;
                </p>

                {/* Action Buttons (Full width on mobile, auto on desktop) */}
                <div className="flex flex-col sm:flex-row gap-2.5 w-full pt-1">
                  <Link href="/commander" className="w-full sm:w-auto">
                    <button className="liquid-red-button w-full sm:w-auto h-12 sm:h-13 px-6 rounded-2xl text-white font-black text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 transition-all">
                      <Bike className="w-4 h-4 stroke-[2.5]" />
                      <span>Commander une course</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>

                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <button className="w-full sm:w-auto h-12 sm:h-13 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95 transition-all">
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>WhatsApp : {siteConfig.displayPhone}</span>
                    </button>
                  </a>
                </div>

                {/* 3 Quick Reassurance Bullets */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2 text-[11px] font-bold text-[#4A463D]">
                  <span className="px-2.5 py-1 rounded-xl bg-white border border-[#E8DEC9] flex items-center gap-1 shadow-2xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Colis 100% licites</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-xl bg-white border border-[#E8DEC9] flex items-center gap-1 shadow-2xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Code secret de remise</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-xl bg-white border border-[#E8DEC9] flex items-center gap-1 shadow-2xs">
                    <Clock className="w-3.5 h-3.5 text-[#E52E2D]" />
                    <span>Rapide & ponctuel</span>
                  </span>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* 3. NOS 6 SERVICES (Sleek 2-column grid on mobile, 3-column on desktop) */}
        <section id="services" className="px-4 py-8 sm:py-12 bg-[#F4EDE2]/50 border-y border-[#E8DEC9]">
          <div className="container max-w-5xl mx-auto">
            
            <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
              <span className="text-[10px] sm:text-xs font-black uppercase text-[#E52E2D] tracking-wider block mb-1">
                Nos Services Officiels
              </span>
              <h2 className="text-xl sm:text-3xl font-black text-[#121115] tracking-tight">
                Que souhaitez-vous faire livrer ?
              </h2>
            </div>

            {/* Grid of 6 Services */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
              {CATEGORIES.map((cat) => {
                const IconComp = ICON_MAP[cat.icon] || PackageCheck;
                return (
                  <Link
                    key={cat.id}
                    href={`/commander?category=${cat.slug}`}
                    className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border border-[#E8DEC9] hover:border-[#E52E2D] hover:shadow-md transition-all duration-200 flex flex-col justify-between group active:scale-98 text-left"
                  >
                    <div>
                      {/* Icon & Badge */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#E52E2D]/10 text-[#E52E2D] flex items-center justify-center group-hover:bg-[#E52E2D] group-hover:text-white transition-colors">
                          <IconComp className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
                        </div>
                        {cat.badge && (
                          <span className="hidden sm:inline-block text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-[#E52E2D]/10 text-[#E52E2D]">
                            {cat.badge}
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="text-xs sm:text-sm font-black text-[#121115] group-hover:text-[#E52E2D] transition-colors line-clamp-1 mb-1">
                        {cat.name}
                      </h3>

                      <p className="hidden sm:block text-[11px] text-[#7A7468] line-clamp-2 leading-relaxed mb-3">
                        {cat.description}
                      </p>
                    </div>

                    {/* Price & Arrow */}
                    <div className="pt-2 sm:pt-3 border-t border-[#E8DEC9]/50 flex items-center justify-between mt-auto">
                      <span className="text-[11px] sm:text-xs font-black text-[#121115]">
                        dès {cat.basePrice.toLocaleString()} F
                      </span>
                      <span className="w-6 h-6 rounded-full bg-[#FAF7F2] text-[#E52E2D] flex items-center justify-center group-hover:bg-[#E52E2D] group-hover:text-white transition-colors">
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

          </div>
        </section>

        {/* 4. RETRAIT EN GARE (Modern, Compact Glass Card) */}
        <section id="gares" className="px-4 py-8 sm:py-12">
          <div className="container max-w-4xl mx-auto">
            <div className="rounded-3xl bg-white border border-[#E8DEC9] p-5 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="space-y-3 text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-black uppercase">
                  <Bus className="w-3 h-3" />
                  <span>Service Très Demandé à Daloa</span>
                </div>
                
                <h3 className="text-lg sm:text-2xl font-black text-[#121115] tracking-tight">
                  Un colis arrive par car à Daloa ?
                </h3>
                
                <p className="text-xs sm:text-sm text-[#4A463D] leading-relaxed max-w-xl">
                  Transmettez-nous le numéro de reçu ou bordereau. Notre motard se rend à la gare (UTB, SBTA, CTE, CKS...) et vous livre chez vous.
                </p>

                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-[#7A7468]">
                  <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E8DEC9]">Gare UTB</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E8DEC9]">Gare SBTA</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E8DEC9]">Gare CTE</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E8DEC9]">Gare CKS</span>
                </div>
              </div>

              <div className="w-full md:w-auto shrink-0 flex flex-col sm:flex-row md:flex-col gap-2.5">
                <Link href="/commander?category=gares" className="w-full sm:w-auto">
                  <button className="liquid-red-button w-full sm:w-auto h-11 px-5 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md">
                    <Bus className="w-4 h-4" />
                    <span>Faire retirer mon colis (1 500 F)</span>
                  </button>
                </Link>

                <a
                  href="https://wa.me/2250748778281?text=Bonjour%20Sika%20Livraison,%20j%27ai%20un%20colis%20%C3%A0%20r%C3%A9cup%C3%A9rer%20en%20gare%20%C3%A0%20Daloa."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto h-11 px-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600 fill-current" />
                  <span>Envoyer reçu sur WhatsApp</span>
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* 5. SUIVI EXPRESS EN 1 CLIC (Compact Bar) */}
        <section id="suivi" className="px-4 py-8 bg-[#F4EDE2]/40 border-t border-[#E8DEC9]">
          <div className="container max-w-xl mx-auto text-center">
            
            <span className="text-[10px] font-black uppercase text-[#E52E2D] tracking-wider block mb-1">
              Suivi de colis
            </span>
            <h3 className="text-base sm:text-lg font-black text-[#121115] mb-3">
              Suivre une course en temps réel
            </h3>

            <form onSubmit={handleTrackSubmit} className="flex gap-2 max-w-md mx-auto">
              <input
                type="text"
                placeholder="N° de suivi (Ex : SIKA-8241)"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                className="h-11 px-3.5 rounded-xl bg-white border border-[#E8DEC9] text-xs font-bold text-[#121115] flex-1 focus:outline-none focus:border-[#E52E2D]"
              />
              <button
                type="submit"
                className="liquid-red-button h-11 px-4 rounded-xl text-white font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md shrink-0"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Suivre</span>
              </button>
            </form>

          </div>
        </section>

        {/* 6. FLOATING WHATSAPP BUTTON */}
        <div className="fixed bottom-20 md:bottom-6 right-4 z-40">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-3 rounded-full bg-emerald-600 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all"
            title="WhatsApp Sika Livraison"
          >
            <MessageCircle className="w-6 h-6 fill-current" />
            <span className="hidden sm:inline text-xs font-black pr-1">
              {siteConfig.displayPhone}
            </span>
          </a>
        </div>

      </div>
    </PageShell>
  );
}
