"use client";

import * as React from "react";
import { AdminOtpLivePanel } from "../../../components/sections/admin-otp-live-panel";

export default function AdminCodesSmsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1C1814]">
          Relais Codes SMS / OTP
        </h1>
        <p className="text-xs text-[#5C5343] mt-1">
          Console de relais temporaire en attendant vos clés API SMS : chaque demande de code Client ou Livreur Pro arrive ici en direct.
        </p>
      </div>

      <AdminOtpLivePanel onlyActive={false} />
    </div>
  );
}
