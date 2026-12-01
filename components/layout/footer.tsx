import Link from "next/link";
import { siteConfig } from "../../config/site";
import { Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E8DEC9] bg-[#F4EDE2]/60 text-[#4A463D] py-6 pb-22 md:pb-6">
      <div className="container max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-black text-[#121115]">
            <span className="text-[#E52E2D]">SIKA</span> LIVRAISON
          </span>
          <span className="text-[#7A7468]">•</span>
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1 font-bold text-[#121115] hover:text-[#E52E2D]"
          >
            <Phone className="w-3.5 h-3.5 text-[#E52E2D]" />
            <span>{siteConfig.displayPhone}</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-[#7A7468]">
          <Link href="/livreur" className="hover:text-[#121115] font-semibold">
            Espace Livreur
          </Link>
          <Link href="/cgu" className="hover:text-[#121115]">
            CGU
          </Link>
          <Link href="/confidentialite" className="hover:text-[#121115]">
            Confidentialité
          </Link>
        </div>
      </div>
    </footer>
  );
}
