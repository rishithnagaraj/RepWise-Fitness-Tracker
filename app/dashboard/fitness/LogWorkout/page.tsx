"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

type SavedSet = {
  id: string;
  exercise: string;
  weight: number;
  reps: number;
  createdAt: number;
};

type SavedWorkout = {
  id: string;
  createdAt: number;
  sets: SavedSet[];
};

const STORAGE_KEY = "rw:workouts";

function loadWorkouts(): SavedWorkout[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as SavedWorkout[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function LogWorkoutPage() {
  const router = useRouter();

  // ✅ no useEffect needed; state loads once on first render in the browser
  const [workouts, setWorkouts] = useState<SavedWorkout[]>(() =>
    typeof window === "undefined" ? [] : loadWorkouts(),
  );

  const totalWorkouts = workouts.length;

  const totalSets = useMemo(
    () => workouts.reduce((acc, w) => acc + (w.sets?.length ?? 0), 0),
    [workouts],
  );

  function deleteWorkout(id: string) {
    const next = workouts.filter((w) => w.id !== id);
    setWorkouts(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function clearAll() {
    setWorkouts([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => router.push("/dashboard/fitness")}
          className="rounded-md border px-4 py-2 hover:opacity-80"
          type="button"
        >
          ← Back
        </button>

        <div className="mt-6 flex items-end justify-between gap-3">
          <div>
            <h1 className="text-4xl font-bold">Past Workouts</h1>
            <p className="mt-2 text-lg opacity-80">
              Workouts: <span className="font-semibold">{totalWorkouts}</span> ·
              Sets: <span className="font-semibold">{totalSets}</span>
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/dashboard/fitness/StartWorkout")}
            >
              Start Workout
            </Button>
            <Button type="button" variant="destructive" onClick={clearAll}>
              Clear All
            </Button>
          </div>
        </div>

        {workouts.length === 0 ? (
          <div className="mt-6 rounded-xl border p-5">
            <p className="opacity-80">No saved workouts yet.</p>
            <p className="mt-2 opacity-80">
              Finish a workout on Start Workout, then come back here.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {workouts.map((w) => (
              <div key={w.id} className="rounded-xl border p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm opacity-80">
                      {new Date(w.createdAt).toLocaleString()}
                    </div>
                    <div className="mt-1 font-semibold">
                      {w.sets.length} sets
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => deleteWorkout(w.id)}
                  >
                    Delete
                  </Button>
                </div>

                <div className="mt-4 space-y-2">
                  {w.sets.map((s, idx) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between rounded-lg border px-4 py-3"
                    >
                      <div className="font-semibold">
                        {idx + 1}. {s.exercise}
                      </div>
                      <div className="opacity-80">
                        {s.weight} x {s.reps}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
