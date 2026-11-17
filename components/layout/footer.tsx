import Link from "next/link";
import { siteConfig } from "../../config/site";
import { Phone, MapPin, Bike, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E8DEC9] bg-[#F4EDE2] text-[#4A463D] py-10 pb-24 md:pb-10">
      <div className="container max-w-5xl mx-auto px-4 space-y-6 text-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-[#E8DEC9]/70">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
            <div className="flex items-center gap-1.5 font-black text-sm text-[#121115]">
              <span className="text-[#E52E2D]">SIKA</span> LIVRAISON
            </div>
            <span className="hidden sm:inline text-[#7A7468]">•</span>
            <span className="font-semibold text-[#E52E2D]">{siteConfig.tagline}</span>
            <span className="hidden sm:inline text-[#7A7468]">•</span>
            <span className="text-[#7A7468]">{siteConfig.coverage}</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E8DEC9] text-[#121115] font-bold hover:border-[#E52E2D] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E52E2D]" />
              <span>{siteConfig.displayPhone}</span>
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-colors"
            >
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#7A7468]">
          <p className="text-center sm:text-left">
            &ldquo;{siteConfig.slogan}&rdquo;
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/cgu" className="hover:text-[#121115] hover:underline">
              Conditions générales
            </Link>
            <Link href="/confidentialite" className="hover:text-[#121115] hover:underline">
              Confidentialité
            </Link>
            <Link href="/livreur/onboarding" className="hover:text-[#E52E2D] font-bold">
              Devenir Livreur à Daloa
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
