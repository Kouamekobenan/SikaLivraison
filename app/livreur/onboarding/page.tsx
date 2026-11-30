"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { ZONES_DALOA } from "../../../config/communes-abidjan";
import { useAuth } from "../../../context/auth-context";
import { ridersApi } from "../../../lib/api/client";
import { Bike, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function RiderOnboardingPage() {
  const router = useRouter();
  const { user, isAuthenticated, refreshProfile } = useAuth();

  const [fullName, setFullName] = React.useState(user?.name || "");
  const [whatsappPhone, setWhatsappPhone] = React.useState(user?.phone || "");
  const [primaryZone, setPrimaryZone] = React.useState(ZONES_DALOA[0].name);
  const [vehicleType, setVehicleType] = React.useState<"MOTO" | "VOITURE" | "VELO">("MOTO");
  const [vehicleModel, setVehicleModel] = React.useState("");
  const [plateNumber, setPlateNumber] = React.useState("");

  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.name || "");
      setWhatsappPhone((prev) => prev || user.phone || "");
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info("Connectez-vous ou inscrivez-vous d’abord par SMS en tant que Livreur Pro.");
      router.push("/inscription");
      return;
    }

    setSubmitting(true);
    try {
      await ridersApi.onboarding({
        fullName,
        whatsappPhone,
        primaryZone,
        vehicleType,
        vehicleModel,
        plateNumber,
      });
      await refreshProfile();
      setSubmitted(true);
      toast.success("Espace Livreur Pro configuré avec succès !");
      setTimeout(() => {
        router.push("/livreur");
      }, 1500);
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors de l’enregistrement du dossier.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container max-w-xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C5343] hover:text-[#1C1814] mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Retour</span>
      </Link>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DEC9] shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF4EA] text-[#DE5E06] flex items-center justify-center">
            <Bike className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#1C1814]">
              Devenir Livreur Pro
            </h1>
            <p className="text-xs text-[#5C5343]">
              Activez votre espace professionnel et recevez des demandes de course
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-[#E4F4EA] border border-[#A3D9B5] text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#2E8B57] mx-auto" />
            <h2 className="text-base font-black text-[#2E8B57]">
              Dossier coursier enregistré !
            </h2>
            <p className="text-xs text-[#5C5343]">
              Redirection vers votre tableau de bord Livreur Pro...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nom et Prénoms *"
              placeholder="Ex: Bakayoko Souleymane"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <Input
              label="Numéro de téléphone WhatsApp *"
              placeholder="+225 07 00 00 00 00"
              value={whatsappPhone}
              onChange={(e) => setWhatsappPhone(e.target.value)}
              required
            />

            <div className="grid grid-cols-3 gap-2">
              {(["MOTO", "VELO", "VOITURE"] as const).map((vt) => (
                <button
                  type="button"
                  key={vt}
                  onClick={() => setVehicleType(vt)}
                  className={`py-2.5 rounded-xl border text-xs font-bold cursor-pointer ${
                    vehicleType === vt
                      ? "bg-[#FFF4EA] border-[#FA7410] text-[#1C1814]"
                      : "bg-white border-[#E8DEC9] text-[#5C5343]"
                  }`}
                >
                  {vt}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-xs font-bold text-[#1C1814]">
                Zone principale d&apos;activité
              </label>
              <select
                value={primaryZone}
                onChange={(e) => setPrimaryZone(e.target.value)}
                className="w-full h-12 px-3 rounded-xl bg-white border border-[#E8DEC9] text-sm font-medium text-[#1C1814]"
              >
                {ZONES_DALOA.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Modèle d'engin *"
              placeholder="Ex: Moto Haojue 125 / Yamaha YBR"
              value={vehicleModel}
              onChange={(e) => setVehicleModel(e.target.value)}
              required
            />
            <Input
              label="Numéro d'immatriculation (Plaque) *"
              placeholder="Ex: 6241 DL 01"
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value)}
              required
            />

            <Button type="submit" size="lg" fullWidth disabled={submitting} className="mt-4">
              {submitting ? "Enregistrement..." : "Activer mon Espace Livreur Pro"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
