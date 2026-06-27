import { StatusBadge } from "./StatusBadge";
import type { ConditionAvailability } from "@/lib/tokaikisen/types";

export function AvailabilityTable({ results }: { results: ConditionAvailability[] }) {
  return (
    <div className="space-y-6">
      {results.map((result) => (
        <section key={result.condition.id} className="border border-slate-200 bg-white">
          <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">{result.condition.name}</h2>
              <p className="text-sm text-slate-600">
                {result.condition.fromPort} → {result.condition.toPort} / {result.condition.startDate} -{" "}
                {result.condition.endDate}
              </p>
            </div>
            <p className="text-xs text-slate-500">最終取得: {formatDateTime(result.fetchedAt)}</p>
          </div>

          {result.error ? (
            <div className="px-5 py-4 text-sm text-rose-700">
              取得に失敗しました: {result.error}
            </div>
          ) : result.items.length === 0 ? (
            <div className="px-5 py-4 text-sm text-slate-600">条件に一致する便はありません。</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3">日付</th>
                    <th className="px-5 py-3">船</th>
                    <th className="px-5 py-3">時刻</th>
                    <th className="px-5 py-3">席種</th>
                    <th className="px-5 py-3">状態</th>
                  </tr>
                </thead>
                <tbody>
                  {result.items.map((item, index) => (
                    <tr
                      key={`${item.date}-${item.ship}-${item.departure}-${item.seatClass}-${index}`}
                      className="border-t border-slate-100"
                    >
                      <td className="px-5 py-3 font-medium text-slate-950">{item.date}</td>
                      <td className="px-5 py-3 text-slate-700">{item.ship}</td>
                      <td className="px-5 py-3 text-slate-700">
                        {item.departure || "--"} → {item.arrival || "--"}
                      </td>
                      <td className="px-5 py-3 text-slate-700">{item.seatClass}</td>
                      <td className="px-5 py-3">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Tokyo",
  }).format(new Date(value));
}
