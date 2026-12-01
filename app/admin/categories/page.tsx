"use client";

import * as React from "react";
import { CATEGORIES } from "../../../config/categories";
import { Badge } from "../../../components/ui/badge";
import { catalogApi } from "../../../lib/api/client";
import { formatXOF } from "../../../lib/utils/format-xof";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = React.useState<any[]>(CATEGORIES);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    catalogApi
      .listCategories()
      .then((res) => {
        if (Array.isArray(res) && res.length > 0) {
          setCategories(res);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#1C1814]">
          Catégories de Livraison ({categories.length})
        </h1>
        <p className="text-xs text-[#5C5343] mt-0.5">
          Catalogue synchronisé en direct avec l&apos;API Sika Livraison.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm space-y-3">
        {loading ? (
          <p className="text-xs text-[#5C5343]">Chargement du catalogue...</p>
        ) : (
          categories.map((c) => (
            <div
              key={c.id || c.slug}
              className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#FBF5E8] border border-[#E8DEC9]"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-[#1C1814]">{c.name}</span>
                  {c.badge && <Badge variant="warning">{c.badge}</Badge>}
                  {c.isActive === false && <Badge variant="danger">Inactif</Badge>}
                </div>
                <span className="text-xs text-[#5C5343] block mt-0.5">{c.description}</span>
              </div>
              <span className="font-black text-sm text-[#E52E2D]">
                dès {formatXOF(c.basePrice)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
