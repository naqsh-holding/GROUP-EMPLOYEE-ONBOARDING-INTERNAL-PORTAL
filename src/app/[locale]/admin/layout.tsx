import { AppShell } from "@/components/layout/app-shell";
import { PrototypeBanner } from "@/components/layout/prototype-banner";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell variant="admin" banner={<PrototypeBanner />}>
      {children}
    </AppShell>
  );
}
