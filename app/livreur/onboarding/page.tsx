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

const VEHICLE_LABELS: Record<"MOTO" | "VELO" | "VOITURE", string> = {
  MOTO: "Moto",
  VELO: "Vélo",
  VOITURE: "Voiture",
};

export default function RiderOnboardingPage() {
  const router = useRouter();
  const { user, isAuthenticated, refreshProfile } = useAuth();

  const [fullName, setFullName] = React.useState(user?.name || "");
  const [whatsappPhone, setWhatsappPhone] = React.useState(user?.phone || "");
  const [primaryZone, setPrimaryZone] = React.useState(ZONES_DALOA[0].name);
  const [vehicleType, setVehicleType] = React.useState<"MOTO" | "VOITURE" | "VELO">(
    "MOTO"
  );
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
      toast.info("Créez d'abord votre compte livreur par SMS.");
      router.push("/inscription?role=RIDER");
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
      toast.success("Profil livreur enregistré !");
      setTimeout(() => {
        router.push("/livreur");
      }, 1200);
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors de l’enregistrement du profil.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container max-w-lg mx-auto px-4 py-6 sm:py-10">
      <Link
        href="/livreur"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A463D] hover:text-[#121115] mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Retour</span>
      </Link>

      <div className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E8DEC9]">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-[#E52E2D]/10 text-[#E52E2D] flex items-center justify-center shrink-0">
            <Bike className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black text-[#121115]">
              Devenir Livreur Sika
            </h1>
            <p className="text-xs text-[#7A7468]">
              Renseignez votre véhicule et votre secteur à Daloa.
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <h2 className="text-base font-black text-emerald-700">
              Profil livreur activé !
            </h2>
            <p className="text-xs text-[#4A463D]">
              Redirection vers votre tableau de bord...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nom et Prénom *"
              placeholder="Ex : Bakayoko Souleymane"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <Input
              label="Numéro WhatsApp *"
              placeholder="07 00 00 00 00"
              value={whatsappPhone}
              onChange={(e) => setWhatsappPhone(e.target.value)}
              required
            />

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#121115] block">
                Type d&apos;engin
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["MOTO", "VELO", "VOITURE"] as const).map((vt) => (
                  <button
                    type="button"
                    key={vt}
                    onClick={() => setVehicleType(vt)}
                    className={`h-10 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                      vehicleType === vt
                        ? "bg-[#E52E2D] border-[#E52E2D] text-white"
                        : "bg-[#FAF7F2] border-[#E8DEC9] text-[#4A463D]"
                    }`}
                  >
                    {VEHICLE_LABELS[vt]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-[#121115] block">
                Quartier principal à Daloa
              </label>
              <select
                value={primaryZone}
                onChange={(e) => setPrimaryZone(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-xs font-bold text-[#121115] focus:bg-white focus:outline-none focus:border-[#E52E2D]"
              >
                {ZONES_DALOA.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Modèle de moto / véhicule *"
              placeholder="Ex : Haojue 125, KTM, Yamaha"
              value={vehicleModel}
              onChange={(e) => setVehicleModel(e.target.value)}
              required
            />
            <Input
              label="Plaque d'immatriculation *"
              placeholder="Ex : 6241 DL 01"
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value)}
              required
            />

            <Button type="submit" size="md" fullWidth disabled={submitting}>
              {submitting ? "Enregistrement..." : "Activer mon compte livreur"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
