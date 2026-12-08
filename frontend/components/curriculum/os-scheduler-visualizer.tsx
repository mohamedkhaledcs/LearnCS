"use client";

import React, { useState, useMemo } from "react";
import { Activity, RotateCcw } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { cn } from "@/lib/utils/utils";

interface ProcInput {
  pid: string;
  arrival: number;
  burst: number;
  priority: number;
  color: string;
}

const DEFAULT_PROCESSES: ProcInput[] = [
  { pid: "P1", arrival: 0, burst: 6, priority: 2, color: "bg-indigo-500" },
  { pid: "P2", arrival: 1, burst: 2, priority: 1, color: "bg-emerald-500" },
  { pid: "P3", arrival: 2, burst: 4, priority: 3, color: "bg-amber-500" },
  { pid: "P4", arrival: 3, burst: 3, priority: 4, color: "bg-purple-500" }
];

type SchedAlgo = "FCFS" | "SJF" | "SRTF" | "PRIORITY" | "RR";

export function OsSchedulerVisualizer() {
  const { language } = useI18n();
  const isAr = language === "ar";

  const [processes, setProcesses] = useState<ProcInput[]>(DEFAULT_PROCESSES);
  const [algo, setAlgo] = useState<SchedAlgo>("RR");
  const [quantum, setQuantum] = useState(2);

  const schedule = useMemo(() => {
    const slices: { pid: string; start: number; end: number; color: string }[] = [];
    const n = processes.length;
    const rem = new Map(processes.map((p) => [p.pid, Math.max(1, p.burst)]));
    const finish = new Map<string, number>();
    let time = 0;

    if (algo === "FCFS" || algo === "SJF" || algo === "PRIORITY") {
      const done = new Set<string>();
      while (done.size < n) {
        const ready = processes.filter((p) => !done.has(p.pid) && p.arrival <= time);
        if (ready.length === 0) {
          const nextArr = Math.min(...processes.filter((p) => !done.has(p.pid)).map((p) => p.arrival));
          slices.push({ pid: "IDLE", start: time, end: nextArr, color: "bg-neutral-800" });
          time = nextArr;
          continue;
        }
        ready.sort((a, b) => {
          if (algo === "SJF") return a.burst - b.burst || a.arrival - b.arrival;
          if (algo === "PRIORITY") return a.priority - b.priority || a.arrival - b.arrival;
          return a.arrival - b.arrival;
        });
        const cur = ready[0];
        const b = Math.max(1, cur.burst);
        slices.push({ pid: cur.pid, start: time, end: time + b, color: cur.color });
        time += b;
        finish.set(cur.pid, time);
        done.add(cur.pid);
      }
    } else if (algo === "SRTF") {
      while (finish.size < n) {
        const ready = processes.filter((p) => (rem.get(p.pid) || 0) > 0 && p.arrival <= time);
        if (ready.length === 0) {
          const nextArr = Math.min(...processes.filter((p) => (rem.get(p.pid) || 0) > 0).map((p) => p.arrival));
          slices.push({ pid: "IDLE", start: time, end: nextArr, color: "bg-neutral-800" });
          time = nextArr;
          continue;
        }
        ready.sort((a, b) => (rem.get(a.pid)! - rem.get(b.pid)!) || (a.arrival - b.arrival));
        const cur = ready[0];
        const last = slices[slices.length - 1];
        if (last && last.pid === cur.pid && last.end === time) {
          last.end = time + 1;
        } else {
          slices.push({ pid: cur.pid, start: time, end: time + 1, color: cur.color });
        }
        time += 1;
        const left = rem.get(cur.pid)! - 1;
        rem.set(cur.pid, left);
        if (left === 0) finish.set(cur.pid, time);
      }
    } else {
      const sorted = [...processes].sort((a, b) => a.arrival - b.arrival);
      const q: ProcInput[] = [];
      const inQ = new Set<string>();
      while (finish.size < n) {
        for (const p of sorted) {
          if (p.arrival <= time && (rem.get(p.pid) || 0) > 0 && !inQ.has(p.pid)) {
            q.push(p);
            inQ.add(p.pid);
          }
        }
        if (q.length === 0) {
          const nextArr = Math.min(...sorted.filter((p) => (rem.get(p.pid) || 0) > 0).map((p) => p.arrival));
          slices.push({ pid: "IDLE", start: time, end: nextArr, color: "bg-neutral-800" });
          time = nextArr;
          continue;
        }
        const cur = q.shift()!;
        const run = Math.min(quantum, rem.get(cur.pid)!);
        slices.push({ pid: cur.pid, start: time, end: time + run, color: cur.color });
        time += run;
        const left = rem.get(cur.pid)! - run;
        rem.set(cur.pid, left);
        for (const p of sorted) {
          if (p.arrival <= time && (rem.get(p.pid) || 0) > 0 && !inQ.has(p.pid) && p.pid !== cur.pid) {
            q.push(p);
            inQ.add(p.pid);
          }
        }
        if (left > 0) {
          q.push(cur);
        } else {
          finish.set(cur.pid, time);
        }
      }
    }

    const metrics = processes.map((p) => {
      const ct = finish.get(p.pid) ?? time;
      const tat = ct - p.arrival;
      const wt = Math.max(0, tat - Math.max(1, p.burst));
      return { pid: p.pid, arrival: p.arrival, burst: p.burst, priority: p.priority, ct, tat, wt };
    });

    const avgWait = (metrics.reduce((s, m) => s + m.wt, 0) / n).toFixed(2);
    const avgTat = (metrics.reduce((s, m) => s + m.tat, 0) / n).toFixed(2);
    return { slices, totalTime: Math.max(1, time), metrics, avgWait, avgTat };
  }, [processes, algo, quantum]);

  const updateProc = (idx: number, field: "arrival" | "burst" | "priority", val: number) => {
    setProcesses((prev) =>
      prev.map((p, i) =>
        i === idx
          ? { ...p, [field]: Math.max(field === "arrival" ? 0 : 1, Math.min(20, Number.isNaN(val) ? 1 : val)) }
          : p
      )
    );
  };

  return (
    <div className="p-6 md:p-8 rounded-3xl bg-neutral-900/90 border border-white/10 shadow-2xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              {isAr ? "محاكي جدولة المعالج (OS CPU Scheduling Lab)" : "OS CPU Scheduler & Gantt Chart Lab"}
            </h3>
            <p className="text-xs text-neutral-400">
              {isAr
                ? "جرّب FCFS وSJF وSRTF وPriority وRound Robin وعدّل أزمنة الوصول والتنفيذ لحساب زمن الانتظار."
                : "Compare FCFS, SJF, SRTF (Preemptive), Priority, and Round Robin with customizable arrivals and bursts."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2" dir="ltr">
          {(["FCFS", "SJF", "SRTF", "PRIORITY", "RR"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAlgo(a)}
              className={cn(
                "px-3 py-1.5 rounded-xl border text-xs font-mono font-bold cursor-pointer",
                algo === a ? "bg-indigo-600 border-indigo-400 text-white" : "bg-black/40 border-white/10 text-neutral-400"
              )}
            >
              {a}
            </button>
          ))}
          {algo === "RR" && (
            <select
              value={quantum}
              onChange={(e) => setQuantum(Number(e.target.value))}
              className="px-2.5 py-1.5 rounded-xl bg-black/50 border border-white/15 text-xs font-mono text-white"
            >
              <option value={1}>q = 1</option>
              <option value={2}>q = 2</option>
              <option value={3}>q = 3</option>
              <option value={4}>q = 4</option>
            </select>
          )}
          <button
            type="button"
            onClick={() => setProcesses(DEFAULT_PROCESSES)}
            className="p-1.5 rounded-xl bg-black/40 border border-white/10 text-neutral-400 hover:text-white cursor-pointer"
            title="Reset processes"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Gantt Chart */}
      <div className="space-y-2" dir="ltr">
        <div className="text-xs font-mono text-neutral-400">Gantt Chart Timeline (0 to {schedule.totalTime} ms)</div>
        <div className="flex h-12 rounded-2xl overflow-hidden border border-white/15 bg-black/50">
          {schedule.slices.map((s, idx) => (
            <div
              key={idx}
              style={{ width: `${((s.end - s.start) / schedule.totalTime) * 100}%` }}
              className={cn("flex items-center justify-center border-r border-black/40 text-[11px] font-mono font-bold text-white px-1 truncate", s.color)}
              title={`${s.pid}: [${s.start}, ${s.end}]`}
            >
              {s.pid} ({s.start}-{s.end})
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Process Inputs & Calculated Metrics */}
      <div className="overflow-x-auto" dir="ltr">
        <table className="w-full text-xs font-mono text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-neutral-400">
              <th className="py-2 pr-3">Process</th>
              <th className="py-2 pr-3">Arrival</th>
              <th className="py-2 pr-3">Burst</th>
              <th className="py-2 pr-3">Priority (1=high)</th>
              <th className="py-2 pr-3">Finish</th>
              <th className="py-2 pr-3">Turnaround</th>
              <th className="py-2">Wait</th>
            </tr>
          </thead>
          <tbody>
            {schedule.metrics.map((m, idx) => (
              <tr key={m.pid} className="border-b border-white/5 text-neutral-200">
                <td className="py-2 pr-3 font-bold text-indigo-300">{m.pid}</td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={m.arrival}
                    onChange={(e) => updateProc(idx, "arrival", Number(e.target.value))}
                    className="w-14 px-2 py-1 rounded bg-black/50 border border-white/15 text-white"
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={m.burst}
                    onChange={(e) => updateProc(idx, "burst", Number(e.target.value))}
                    className="w-14 px-2 py-1 rounded bg-black/50 border border-white/15 text-white"
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={m.priority}
                    onChange={(e) => updateProc(idx, "priority", Number(e.target.value))}
                    className="w-14 px-2 py-1 rounded bg-black/50 border border-white/15 text-white"
                  />
                </td>
                <td className="py-2 pr-3">{m.ct} ms</td>
                <td className="py-2 pr-3 text-cyan-300">{m.tat} ms</td>
                <td className="py-2 text-emerald-300">{m.wt} ms</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-6 text-sm text-neutral-300 font-mono">
        <span>
          {isAr ? "متوسط زمن الانتظار:" : "Average Wait:"}{" "}
          <strong className="text-emerald-300">{schedule.avgWait} ms</strong>
        </span>
        <span>
          {isAr ? "متوسط زمن الاكتمال:" : "Average Turnaround:"}{" "}
          <strong className="text-cyan-300">{schedule.avgTat} ms</strong>
        </span>
        <span>
          {isAr ? "إجمالي الزمن:" : "Total Span:"}{" "}
          <strong className="text-indigo-300">{schedule.totalTime} ms</strong>
        </span>
      </div>
    </div>
  );
}
