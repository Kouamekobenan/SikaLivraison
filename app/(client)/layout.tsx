import * as React from "react";
import { PageShell } from "../../components/layout/page-shell";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageShell>{children}</PageShell>;
}

