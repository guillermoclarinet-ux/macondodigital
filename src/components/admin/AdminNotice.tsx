import { Icon } from "@/components/Icon";

export function AdminNotice({
  ok,
  error,
}: {
  ok?: string | null;
  error?: string | null;
}) {
  if (!ok && !error) return null;
  return (
    <div
      className={`mb-5 flex items-start gap-2 rounded-2xl border p-4 text-sm font-medium ${
        error
          ? "border-coral/30 bg-coral/10 text-ink"
          : "border-leaf/30 bg-leaf/10 text-ink"
      }`}
      role={error ? "alert" : "status"}
    >
      <Icon
        name={error ? "alert" : "check"}
        size={18}
        className={`mt-0.5 shrink-0 ${error ? "text-coral" : "text-leaf"}`}
      />
      <span>{error ?? ok}</span>
    </div>
  );
}
