"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";

type SetEntry = {
  id: string;
  exercise: string;
  weight: number;
  reps: number;
  createdAt: number;
};

type Workout = {
  id: string;
  createdAt: number;
  sets: SetEntry[];
};

const STORAGE_KEY = "rw:workouts";

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

function parseSet(input: string) {
  const cleaned = input.trim().toLowerCase().replace(/\s+/g, "");
  const match = cleaned.match(/^(\d+(\.\d+)?)[x\*](\d+)$/);
  if (!match) return null;

  const weight = Number(match[1]);
  const reps = Number(match[3]);

  if (!Number.isFinite(weight) || !Number.isFinite(reps)) return null;
  if (weight <= 0 || reps <= 0) return null;

  return { weight, reps };
}

export default function StartWorkoutPage() {
  const router = useRouter();

  const [exercise, setExercise] = useState("Bench Press");
  const [setText, setSetText] = useState("");
  const [sets, setSets] = useState<SetEntry[]>([]);

  const totalSets = sets.length;

  const byExercise = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of sets) {
      map.set(s.exercise, (map.get(s.exercise) ?? 0) + 1);
    }
    return Array.from(map.entries());
  }, [sets]);

  function addSet() {
    const parsed = parseSet(setText);
    if (!parsed) return;

    setSets((prev) => [
      ...prev,
      {
        id: uid(),
        exercise,
        weight: parsed.weight,
        reps: parsed.reps,
        createdAt: Date.now(),
      },
    ]);

    setSetText("");
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    addSet();
  }

  function removeSet(id: string) {
    setSets((prev) => prev.filter((s) => s.id !== id));
  }

  function finishWorkout() {
    if (sets.length === 0) return;

    const workout: Workout = {
      id: uid(),
      createdAt: Date.now(),
      sets,
    };

    const existing: Workout[] = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]",
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify([workout, ...existing]));

    setSets([]);
    setSetText("");
    router.push("/dashboard/fitness/LogWorkout");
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

        <h1 className="mt-6 text-4xl font-bold">Start Workout</h1>
        <p className="mt-2 text-lg opacity-80">Add your sets and reps!</p>

        <div className="mt-8 rounded-xl border p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label className="text-sm font-medium">Exercise</label>
              <select
                value={exercise}
                onChange={(e) => setExercise(e.target.value)}
                className="mt-1 w-full rounded-md border px-3 py-2"
              >
                <option>Bench Press</option>
                <option>Squat</option>
                <option>Deadlift</option>
                <option>Overhead Press</option>
                <option>Pull-Up</option>
                <option>Lat Pulldown</option>
                <option>Row</option>
                <option>Tricep pushdown</option>
                <option>Bicep curls</option>
              </select>
            </div>

            <form onSubmit={handleSubmit} className="flex-1">
              <label className="text-sm font-medium">Set</label>
              <input
                value={setText}
                onChange={(e) => setSetText(e.target.value)}
                placeholder="weight x reps (e.g., 225 x 5)"
                className="mt-1 w-full rounded-md border px-3 py-2"
              />
            </form>

            <Button type="button" onClick={addSet}>
              Add Set
            </Button>
          </div>

          <div className="mt-4 text-sm opacity-80">
            Total sets: <span className="font-semibold">{totalSets}</span>
          </div>

          {byExercise.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {byExercise.map(([name, count]) => (
                <span
                  key={name}
                  className="rounded-full border px-3 py-1 text-sm"
                >
                  {name}: {count}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-semibold">Sets</h2>

          {sets.length === 0 ? (
            <p className="mt-2 opacity-80">No sets yet.</p>
          ) : (
            <div className="mt-3 space-y-2">
              {sets.map((s, idx) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-lg border px-4 py-3"
                >
                  <div className="flex flex-col">
                    <div className="font-semibold">
                      {idx + 1}. {s.exercise}
                    </div>
                    <div className="opacity-80">
                      {s.weight} x {s.reps}
                    </div>
                  </div>

                  <button
                    onClick={() => removeSet(s.id)}
                    className="rounded-md border px-3 py-1 hover:opacity-80"
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 flex gap-3">
          <Button
            type="button"
            onClick={finishWorkout}
            disabled={sets.length === 0}
          >
            Finish Workout
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setSets([]);
              setSetText("");
            }}
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
}
