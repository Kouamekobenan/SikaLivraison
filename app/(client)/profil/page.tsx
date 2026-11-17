"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Button } from "../../../components/ui/button";
import {
  Phone,
  Bike,
  Shield,
  Headphones,
  LogOut,
  ChevronRight,
  BadgeCheck,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProfilPage() {
  const reduceMotion = useReducedMotion();

  // Conteneur : orchestre l'apparition en cascade (stagger)
  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.09,
        delayChildren: reduceMotion ? 0 : 0.05,
      },
    },
  };

  // Éléments : fade + léger glissement vers le haut
  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.5, ease: EASE },
    },
  };

  // Lignes du menu : apparition en cascade à l'intérieur de la carte
  const rowsContainer: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.08 },
    },
  };

  const row: Variants = {
    hidden: { opacity: 0, x: reduceMotion ? 0 : -10 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: reduceMotion ? 0 : 0.4, ease: EASE },
    },
  };

  const rowInteraction = reduceMotion
    ? {}
    : { whileHover: { x: 3 }, whileTap: { scale: 0.985 } };

  const focusRing =
    "outline-none focus-visible:ring-2 focus-visible:ring-[#FA7410]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

  return (
    <motion.div
      className="container max-w-2xl mx-auto px-4 py-8"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={item} className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1814] tracking-tight">
          Mon Profil
        </h1>
        <p className="text-sm text-[#5C5343] mt-0.5">
          Gérez vos coordonnées et vos préférences de livraison.
        </p>
      </motion.div>

      <div className="space-y-6">
        {/* User Card */}
        <motion.div
          variants={item}
          whileHover={reduceMotion ? undefined : { y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="relative overflow-hidden bg-white rounded-3xl p-6 border border-[#E8DEC9] shadow-sm hover:shadow-md transition-shadow duration-300 flex items-center gap-4"
        >
          {/* Halo décoratif discret */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#FA7410]/10 blur-2xl"
          />

          <div className="relative shrink-0">
            {!reduceMotion && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[#FA7410]"
                initial={{ opacity: 0.35, scale: 1 }}
                animate={{ opacity: 0, scale: 1.35 }}
                transition={{
                  duration: 2.4,
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 1.2,
                }}
              />
            )}
            <motion.div
              initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
                delay: 0.2,
              }}
              className="relative w-16 h-16 rounded-full bg-[#FA7410] text-[#1C1814] flex items-center justify-center font-black text-2xl ring-4 ring-[#FFF4EA]"
            >
              KJ
            </motion.div>
          </div>

          <div className="relative min-w-0">
            <h2 className="text-lg font-black text-[#1C1814] truncate">
              Kouamé Jean
            </h2>
            <p className="text-xs text-[#5C5343] flex items-center gap-1 mt-0.5">
              <Phone className="w-3.5 h-3.5 text-[#DE5E06]" />
              +225 07 48 92 10 11
            </p>
            <motion.span
              initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.45, duration: 0.35, ease: EASE }}
              className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full bg-[#E4F4EA] text-[#2E8B57] text-[10px] font-bold"
            >
              <BadgeCheck className="w-3 h-3" />
              Compte vérifié
            </motion.span>
          </div>
        </motion.div>

        {/* Quick Links Menu */}
        <motion.div
          variants={item}
          className="bg-white rounded-3xl p-4 border border-[#E8DEC9] shadow-sm"
        >
          <motion.div
            variants={rowsContainer}
            initial="hidden"
            animate="show"
            className="divide-y divide-[#E8DEC9]/60"
          >
            <motion.div variants={row} {...rowInteraction}>
              <Link
                href="/livreur/onboarding"
                className={`group flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors ${focusRing}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF4EA] text-[#DE5E06] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Bike className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold text-[#1C1814] block">
                      Devenir Livreur FindLiv
                    </span>
                    <span className="text-xs text-[#7D725E]">
                      Rejoignez la flotte et générez des revenus
                    </span>
                  </div>
                </div>
                <span className="flex items-center gap-0.5 text-xs font-bold text-[#DE5E06]">
                  Postuler
                  <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>

            <motion.div variants={row} {...rowInteraction}>
              <Link
                href="/cgu"
                className={`group flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors ${focusRing}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4ECDB] text-[#5C5343] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold text-[#1C1814] block">
                      Conditions générales & Sécurité
                    </span>
                    <span className="text-xs text-[#7D725E]">
                      Protection des biens et des données
                    </span>
                  </div>
                </div>
                <ChevronRight
                  aria-hidden="true"
                  className="w-4 h-4 text-[#7D725E] transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            <motion.div variants={row} {...rowInteraction}>
              <a
                href="tel:+2250700000000"
                className={`group flex items-center justify-between p-3 rounded-2xl hover:bg-[#FBF5E8] transition-colors ${focusRing}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E3EEF9] text-[#2F6FB3] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold text-[#1C1814] block">
                      Service Client FindLiv
                    </span>
                    <span className="text-xs text-[#7D725E]">
                      Assistance téléphonique Abidjan 7j/7
                    </span>
                  </div>
                </div>
                <span className="flex items-center gap-0.5 text-xs font-bold text-[#2F6FB3]">
                  Appeler
                  <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Logout */}
        <motion.div variants={item} className="text-center pt-2">
          <motion.div
            className="inline-block"
            whileHover={reduceMotion ? undefined : { scale: 1.03 }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <Link href="/connexion">
              <Button
                variant="ghost"
                size="sm"
                className="text-[#D64545] hover:text-[#D64545] hover:bg-[#D64545]/10 gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Se déconnecter</span>
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}