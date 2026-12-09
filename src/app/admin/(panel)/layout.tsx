import { requireAdmin } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, demo } = await requireAdmin();
  const usuario = demo ? "Administrador de demostración" : user?.email ?? "Administrador";

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <AdminNav usuario={usuario} demo={demo} />
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
