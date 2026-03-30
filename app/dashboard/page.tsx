import Link from "next/link";
export default function DashboardPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 px-8">
      <div className="w-full max-w-sm space-y-7">
        <h1 className="mb-6 text-center text-3xl font-bold text-zinc-900">
          RepWise
        </h1>
        {/* fitness page*/}
        <Link href="/dashboard/fitness" className="block">
          <button className="w-full rounded-xl border border-zinc-200 bg-white p-6 text-left shadow hover:bg-zinc-600 ">
            <h2 className="text-xl font-semibold">Fitness</h2>
            <p className="mt-1 text-sm text-zinc-600">workouts and lifts</p>
          </button>
        </Link>
        {/* Nutrition Page*/}
        <button className="w-full rounded-xl border border-zinc-200 bg-zinc-300 p-6 text-left shadow ">
          <h2 className="text-xl font-semibold">Nutrition</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Log meals and macros (coming soon)
          </p>
        </button>
        {/* Weight age */}
        <button className="w-full rounded-xl border border-zinc-200 bg-zinc-300 p-6 text-left shadow">
          <h2 className="text-xl font-semibold">Weight</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Monitor bodyweight progress (coming soon)
          </p>
        </button>
      </div>
    </div>
  );
}
