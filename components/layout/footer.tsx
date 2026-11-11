import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E8DEC9] bg-[#F4ECDB] text-[#5C5343] py-8 pb-24 md:pb-8">
      <div className="container max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-[#1C1814]">FindLiv CI</span>
          <span>•</span>
          <span>Livraison multiservices pensée pour Abidjan</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/cgu" className="hover:text-[#1C1814] hover:underline">
            Conditions générales
          </Link>
          <Link href="/confidentialite" className="hover:text-[#1C1814] hover:underline">
            Confidentialité
          </Link>
          <Link href="/livreur/onboarding" className="hover:text-[#DE5E06] font-semibold">
            Devenir Livreur
          </Link>
        </div>
      </div>
    </footer>
  );
}

