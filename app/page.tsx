import { AvailabilityTable } from "@/components/AvailabilityTable";
import { listConditions, recordFetchLog } from "@/lib/conditions/repository";
import { fetchAvailabilityForConditions } from "@/lib/tokaikisen/fetchAvailability";

export const dynamic = "force-dynamic";

export default async function Home() {
  const conditions = listConditions();
  const results = await fetchAvailabilityForConditions(conditions);

  for (const result of results) {
    recordFetchLog(result.condition.id, result.error ? "error" : "success", result.error);
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-950 md:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-700">Tokai Kisen Seat Watch</p>
            <h1 className="text-3xl font-semibold tracking-normal">東海汽船 空席確認</h1>
          </div>
          <div className="border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
            登録条件: {conditions.length}件 / 通知: 未設定
          </div>
        </div>

        <AvailabilityTable results={results} />

        <p className="text-xs leading-6 text-slate-500">
          このアプリは個人利用の空席確認用です。予約操作は行わず、公式サイトへの取得頻度を抑えて利用します。
        </p>
      </div>
    </main>
  );
}
