"use client";

import * as React from "react";
import { AdminOtpLivePanel } from "../../../components/sections/admin-otp-live-panel";

export default function AdminCodesSmsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#121115]">
          Relais Codes SMS / OTP
        </h1>
        <p className="text-xs text-[#7A7468] mt-0.5">
          Chaque demande de connexion Client ou Livreur apparaît ici en temps réel.
        </p>
      </div>

      <AdminOtpLivePanel onlyActive={false} />
    </div>
  );
}
