import { AppShell } from "@/components/layout/app-shell";
import { PrototypeBanner } from "@/components/layout/prototype-banner";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell variant="portal" banner={<PrototypeBanner />}>
      {children}
    </AppShell>
  );
}
