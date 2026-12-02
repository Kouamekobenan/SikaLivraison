"use client";

import * as React from "react";
import Image from "next/image";
import { toast } from "sonner";
import { CATEGORIES, Category } from "../../../config/categories";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { adminApi, catalogApi } from "../../../lib/api/client";
import { Check } from "lucide-react";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = React.useState<Category[]>(CATEGORIES);
  const [draftPrices, setDraftPrices] = React.useState<Record<string, number>>({});
  const [draftActive, setDraftActive] = React.useState<Record<string, boolean>>({});
  const [loading, setLoading] = React.useState(true);
  const [savingSlug, setSavingSlug] = React.useState<string | null>(null);

  const loadCategories = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi
        .listCategories()
        .catch(() => catalogApi.listCategories());
      if (Array.isArray(res) && res.length > 0) {
        const merged: Category[] = res.map((c: any, idx: number) => {
          const localMatch = CATEGORIES.find((lc) => lc.slug === c.slug);
          return {
            id: c.id || c.slug,
            slug: c.slug,
            name: c.name,
            description: c.description,
            icon: c.icon || localMatch?.icon || "PackageCheck",
            image: localMatch?.image || "/images/course.jpg",
            badge: c.badge ?? localMatch?.badge,
            highlight: c.highlight ?? localMatch?.highlight,
            basePrice: Number(c.basePrice),
            isActive: c.isActive !== false,
            sortOrder: c.sortOrder ?? idx + 1,
          };
        });
        setCategories(merged);

        const pricesMap: Record<string, number> = {};
        const activeMap: Record<string, boolean> = {};
        for (const item of merged) {
          pricesMap[item.slug] = item.basePrice;
          activeMap[item.slug] = item.isActive !== false;
        }
        setDraftPrices(pricesMap);
        setDraftActive(activeMap);
      }
    } catch {
      const pricesMap: Record<string, number> = {};
      const activeMap: Record<string, boolean> = {};
      for (const item of CATEGORIES) {
        pricesMap[item.slug] = item.basePrice;
        activeMap[item.slug] = true;
      }
      setDraftPrices(pricesMap);
      setDraftActive(activeMap);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const handleSaveCategory = async (cat: Category, index: number) => {
    const newPrice = Number(draftPrices[cat.slug] ?? cat.basePrice);
    const newIsActive = draftActive[cat.slug] ?? true;

    if (Number.isNaN(newPrice) || newPrice < 100) {
      toast.error("Veuillez saisir un tarif valide (minimum 100 FCFA).");
      return;
    }

    setSavingSlug(cat.slug);
    try {
      await adminApi.upsertCategory({
        slug: cat.slug,
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
        badge: cat.badge || undefined,
        highlight: cat.highlight || undefined,
        basePrice: newPrice,
        isActive: newIsActive,
      });

      toast.success(`Tarif "${cat.name}" mis à jour à ${newPrice.toLocaleString()} FCFA !`);
      await loadCategories();
    } catch (err: any) {
      toast.error(
        err?.message ||
          "Impossible d'enregistrer. Vérifiez que vous êtes connecté en Administrateur."
      );
    } finally {
      setSavingSlug(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Catégories & Tarifs de base ({categories.length})
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Modifiez le prix de départ (FCFA) de chaque service : la mise à jour s&apos;applique immédiatement sur l&apos;accueil et les commandes.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DEC9] space-y-3">
        {loading ? (
          <p className="text-xs text-[#5C5343]">Chargement des catégories...</p>
        ) : (
          categories.map((c, idx) => {
            const currentDraftPrice = draftPrices[c.slug] ?? c.basePrice;
            const currentDraftActive = draftActive[c.slug] ?? (c.isActive !== false);
            const hasChanges =
              Number(currentDraftPrice) !== c.basePrice ||
              currentDraftActive !== (c.isActive !== false);

            return (
              <div
                key={c.id || c.slug}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DEC9]"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="relative w-12 h-12 rounded-xl bg-white border border-[#E8DEC9] overflow-hidden shrink-0">
                    <Image
                      src={c.image}
                      alt={c.name}
                      fill
                      className="object-contain p-1"
                      sizes="48px"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-sm text-[#121115]">
                        {c.name}
                      </span>
                      <Badge variant={currentDraftActive ? "success" : "neutral"}>
                        {currentDraftActive ? "Actif" : "Masqué"}
                      </Badge>
                    </div>
                    <p className="text-xs text-[#5C5343] mt-0.5 line-clamp-1">
                      {c.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#4A463D] cursor-pointer mr-1">
                    <input
                      type="checkbox"
                      checked={currentDraftActive}
                      onChange={(e) =>
                        setDraftActive((prev) => ({
                          ...prev,
                          [c.slug]: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 rounded accent-[#E52E2D]"
                    />
                    <span>Actif</span>
                  </label>

                  <div className="relative w-32">
                    <input
                      type="number"
                      min={100}
                      step={100}
                      value={currentDraftPrice}
                      onChange={(e) =>
                        setDraftPrices((prev) => ({
                          ...prev,
                          [c.slug]: Number(e.target.value),
                        }))
                      }
                      className="w-full h-10 pl-3 pr-10 rounded-xl bg-white border border-[#E8DEC9] text-xs font-black text-[#121115] focus:outline-none focus:border-[#E52E2D]"
                    />
                    <span className="absolute right-3 top-2.5 text-[11px] font-bold text-[#7A7468]">
                      F
                    </span>
                  </div>

                  <Button
                    size="sm"
                    disabled={savingSlug === c.slug || !hasChanges}
                    onClick={() => handleSaveCategory(c, idx)}
                    className="h-10 px-3.5 text-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {savingSlug === c.slug ? "..." : "Enregistrer"}
                    </span>
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
