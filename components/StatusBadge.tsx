import type { SeatStatus } from "@/lib/tokaikisen/types";

const statusLabels: Record<SeatStatus, string> = {
  available: "空席あり",
  limited: "残りわずか",
  full: "満席",
  unknown: "不明",
};

const statusClasses: Record<SeatStatus, string> = {
  available: "border-emerald-200 bg-emerald-50 text-emerald-700",
  limited: "border-amber-200 bg-amber-50 text-amber-700",
  full: "border-rose-200 bg-rose-50 text-rose-700",
  unknown: "border-slate-200 bg-slate-50 text-slate-600",
};

export function StatusBadge({ status }: { status: SeatStatus }) {
  return (
    <span className={`inline-flex rounded border px-2 py-1 text-xs font-medium ${statusClasses[status]}`}>
      {statusLabels[status]}
    </span>
  );
}
