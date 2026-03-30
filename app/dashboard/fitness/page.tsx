"use client";

import { useRouter } from "next/navigation";

export default function FitnessDashboard() {
  const router = useRouter();

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold text-center">Repwise Fitness</h1>
        <p className="mt-2 text-center text-lg opacity-80">
          Choose what you want to do.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {/* Start Workout */}
          <button
            onClick={() => router.push("/dashboard/fitness/StartWorkout")}
            className="
              rounded-xl border border-zinc-900
              border-radius: 8px 
            
              p-6 text-left
              transition
              hover:border-gray-500 
             
            "
          >
            <div className="text-2xl font-semibold mb-2">Start Workout</div>
            <div className="opacity-80">Track sets live while you train.</div>
          </button>

          {/* Log Workout */}
          <button
            onClick={() => router.push("/dashboard/fitness/LogWorkout")}
            className="
              rounded-xl border border-zinc-900
              border-radius: 8px 
            
              p-6 text-left
              transition
              hover:border-gray-500 
             
            "
          >
            <div className="text-2xl font-semibold mb-2">Log Workout</div>
            <div className="opacity-80">
              Add lifts manually + Check out your past workouts!
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
