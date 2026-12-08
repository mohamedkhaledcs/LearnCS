"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  Database,
  Globe,
  Layers,
  RotateCcw,
  Server,
  ShieldAlert,
  Zap
} from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { cn } from "@/lib/utils/utils";

type LbStrategy = "round_robin" | "least_conn" | "consistent_hash";
type DbTopology = "single" | "read_replicas" | "sharded";

export function SystemDesignVisualizer() {
  const { language } = useI18n();
  const isAr = language === "ar";

  const [incomingRps, setIncomingRps] = useState(25000);
  const [appNodes, setAppNodes] = useState(4);
  const [lbStrategy, setLbStrategy] = useState<LbStrategy>("consistent_hash");
  const [cdnEnabled, setCdnEnabled] = useState(true);
  const [cacheHitRate, setCacheHitRate] = useState(80);
  const [dbTopology, setDbTopology] = useState<DbTopology>("read_replicas");
  const [asyncQueue, setAsyncQueue] = useState(true);

  const metrics = useMemo(() => {
    const cdnOffload = cdnEnabled ? 0.3 : 0;
    const afterCdnRps = Math.round(incomingRps * (1 - cdnOffload));
    const perNodeRps = Math.round(afterCdnRps / Math.max(1, appNodes));
    const cacheMissRatio = 1 - cacheHitRate / 100;

    // 75% reads, 25% writes workload split
    const readRpsToOrigin = Math.round(afterCdnRps * 0.75 * cacheMissRatio);
    const writeRpsRaw = Math.round(afterCdnRps * 0.25);
    const writeSpikeFactor = asyncQueue ? 0.45 : 1.0;
    const effectiveWriteRps = Math.round(writeRpsRaw * writeSpikeFactor);

    const dbReadCapacity =
      dbTopology === "sharded" ? 28000 : dbTopology === "read_replicas" ? 16000 : 4500;
    const dbWriteCapacity = dbTopology === "sharded" ? 18000 : 3500;

    const dbReadUtil = Math.min(180, Math.round((readRpsToOrigin / dbReadCapacity) * 100));
    const dbWriteUtil = Math.min(180, Math.round((effectiveWriteRps / dbWriteCapacity) * 100));
    const appUtil = Math.min(180, Math.round((perNodeRps / 6000) * 100));
    const peakUtil = Math.max(dbReadUtil, dbWriteUtil, appUtil);

    const baseLatency = 18 - (cdnEnabled ? 6 : 0) - Math.round(cacheHitRate * 0.1) + (asyncQueue ? 2 : 9);
    const overloadPenalty = peakUtil > 85 ? Math.round((peakUtil - 85) * 3.8) : 0;
    const p95LatencyMs = Math.max(8, baseLatency + overloadPenalty);

    const isSpof = dbTopology === "single" || appNodes === 1;
    const sla =
      peakUtil >= 100
        ? "97.4%"
        : isSpof
        ? "99.5% (SPOF)"
        : peakUtil > 80
        ? "99.9%"
        : "99.99%";

    let bottleneckEn = "Balanced: traffic fits cleanly inside App + Cache + DB headroom.";
    let bottleneckAr = "متوازن: الحمل موزّع بكفاءة بين الخوادم والكاش وقاعدة البيانات.";
    let status: "healthy" | "warning" | "critical" = "healthy";

    if (dbWriteUtil >= 100) {
      status = "critical";
      bottleneckEn = "Write Bottleneck: Single primary DB saturated. Enable Async Queue or Sharding.";
      bottleneckAr = "عنق زجاجة في الكتابة: القاعدة الرئيسية مشبعة. فعّل طابور الرسائل أو التقسيم (Sharding).";
    } else if (dbReadUtil >= 100) {
      status = "critical";
      bottleneckEn = "Read Storm: Cache misses overwhelm DB reads. Raise Redis Cache Hit % or add Replicas.";
      bottleneckAr = "عاصفة قراءة: الكاش لا يكفي لصد الطلبات. ارفع نسبة الكاش أو أضف نسخ قراءة (Replicas).";
    } else if (appUtil >= 100) {
      status = "critical";
      bottleneckEn = "Compute Saturation: App nodes overloaded. Scale horizontal app instances.";
      bottleneckAr = "تشبّع المعالجة: خوادم التطبيقات مثقلة. أضف المزيد من الخوادم الأفقية.";
    } else if (isSpof || peakUtil > 75) {
      status = "warning";
      bottleneckEn = isSpof
        ? "Single Point of Failure detected: single app node or un-replicated primary DB."
        : "High utilization (>75%): add cache or shard headroom before next traffic spike.";
      bottleneckAr = isSpof
        ? "تنبيه نقطة فشل وحيدة (SPOF): وجود خادم واحد أو قاعدة دون نسخ يهدد التوافرية."
        : "استهلاك مرتفع (>75%): زِد هامش الكاش أو العقد قبل ذروة الزوار القادمة.";
    }

    return {
      afterCdnRps,
      perNodeRps,
      readRpsToOrigin,
      effectiveWriteRps,
      dbReadUtil,
      dbWriteUtil,
      appUtil,
      p95LatencyMs,
      sla,
      status,
      bottleneckEn,
      bottleneckAr
    };
  }, [incomingRps, appNodes, cdnEnabled, cacheHitRate, dbTopology, asyncQueue]);

  const handleReset = () => {
    setIncomingRps(25000);
    setAppNodes(4);
    setLbStrategy("consistent_hash");
    setCdnEnabled(true);
    setCacheHitRate(80);
    setDbTopology("read_replicas");
    setAsyncQueue(true);
  };

  return (
    <div
      className="rounded-2xl border border-indigo-500/20 bg-neutral-950/90 p-5 md:p-6 space-y-5 shadow-2xl"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white text-base">
              {isAr ? "محاكي تصميم الأنظمة والتوسع الموزع" : "Distributed System Design & Scaling Lab"}
            </h4>
            <p className="text-xs text-neutral-400">
              {isAr
                ? "اختبر أثر موازن الأحمال و Redis Cache والتقسيم Sharding والطوابير على الضغط والكمون."
                : "Adjust RPS, CDN, Redis caching, DB sharding, and queues to observe live throughput and latency."}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-neutral-300 hover:bg-white/5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {isAr ? "إعادة الضبط" : "Reset"}
        </button>
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 space-y-2">
          <div className="flex justify-between font-medium text-neutral-200">
            <span>{isAr ? "حجم الطلبات/ثانية (RPS)" : "Traffic Load (RPS)"}</span>
            <span className="text-indigo-300 font-mono">{incomingRps.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={2000}
            max={80000}
            step={1000}
            value={incomingRps}
            onChange={(e) => setIncomingRps(Number(e.target.value))}
            className="w-full accent-indigo-500"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 space-y-2">
          <div className="flex justify-between font-medium text-neutral-200">
            <span>{isAr ? "نسبة إصابة الكاش (Redis Hit)" : "Redis Cache Hit Rate"}</span>
            <span className="text-emerald-300 font-mono">{cacheHitRate}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={95}
            step={5}
            value={cacheHitRate}
            onChange={(e) => setCacheHitRate(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 space-y-2">
          <div className="flex justify-between font-medium text-neutral-200">
            <span>{isAr ? "عدد خوادم التطبيق (Stateless)" : "App Cluster Nodes"}</span>
            <span className="text-cyan-300 font-mono">{appNodes}</span>
          </div>
          <input
            type="range"
            min={1}
            max={12}
            step={1}
            value={appNodes}
            onChange={(e) => setAppNodes(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 space-y-2">
          <span className="font-medium text-neutral-200 block">
            {isAr ? "استراتيجية موازن الأحمال" : "Load Balancer Routing"}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["round_robin", "Round Robin"],
                ["least_conn", "Least Conn"],
                ["consistent_hash", "Consistent Hash"]
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setLbStrategy(k)}
                className={cn(
                  "px-2.5 py-1 rounded-md border text-[11px] transition",
                  lbStrategy === k
                    ? "bg-indigo-600/30 border-indigo-400 text-indigo-200"
                    : "border-white/10 text-neutral-400 hover:text-white"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 space-y-2">
          <span className="font-medium text-neutral-200 block">
            {isAr ? "معمارية قاعدة البيانات" : "Database Topology"}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["single", isAr ? "مفردة" : "Single DB"],
                ["read_replicas", isAr ? "نسخ قراءة" : "Read Replicas"],
                ["sharded", isAr ? "مقسّمة Shards" : "Sharded Cluster"]
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setDbTopology(k)}
                className={cn(
                  "px-2.5 py-1 rounded-md border text-[11px] transition",
                  dbTopology === k
                    ? "bg-purple-600/30 border-purple-400 text-purple-200"
                    : "border-white/10 text-neutral-400 hover:text-white"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 flex flex-col justify-between gap-2">
          <label className="flex items-center justify-between cursor-pointer text-neutral-200">
            <span>{isAr ? "شبكة توصيل المحتوى (CDN)" : "Edge CDN Offload (30%)"}</span>
            <input
              type="checkbox"
              checked={cdnEnabled}
              onChange={(e) => setCdnEnabled(e.target.checked)}
              className="accent-indigo-500"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer text-neutral-200">
            <span>{isAr ? "طابور رسائل غير متزامن (Queue)" : "Async Message Queue (Kafka)"}</span>
            <input
              type="checkbox"
              checked={asyncQueue}
              onChange={(e) => setAsyncQueue(e.target.checked)}
              className="accent-indigo-500"
            />
          </label>
        </div>
      </div>

      {/* Pipeline Visualization */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs" dir="ltr">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="flex items-center gap-1.5 text-sky-300 font-semibold mb-1">
            <Globe className="w-4 h-4" />
            <span>1. Edge & L7 LB</span>
          </div>
          <div className="text-neutral-300 font-mono">{metrics.afterCdnRps.toLocaleString()} rps</div>
          <div className="text-[11px] text-neutral-500 mt-0.5">
            {cdnEnabled ? "CDN cached 30%" : "No CDN"} | {lbStrategy}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="flex items-center gap-1.5 text-cyan-300 font-semibold mb-1">
            <Server className="w-4 h-4" />
            <span>2. App Tier ({appNodes}x)</span>
          </div>
          <div className="text-neutral-300 font-mono">
            {metrics.perNodeRps.toLocaleString()} rps/node
          </div>
          <div className="text-[11px] text-neutral-400 mt-0.5">Load: {metrics.appUtil}%</div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="flex items-center gap-1.5 text-emerald-300 font-semibold mb-1">
            <Zap className="w-4 h-4" />
            <span>3. Redis Cache</span>
          </div>
          <div className="text-neutral-300 font-mono">{cacheHitRate}% hit ratio</div>
          <div className="text-[11px] text-neutral-500 mt-0.5">
            Origin reads: {metrics.readRpsToOrigin.toLocaleString()}/s
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="flex items-center gap-1.5 text-purple-300 font-semibold mb-1">
            <Database className="w-4 h-4" />
            <span>4. DB ({dbTopology})</span>
          </div>
          <div className="text-neutral-300 font-mono">
            R:{metrics.dbReadUtil}% | W:{metrics.dbWriteUtil}%
          </div>
          <div className="text-[11px] text-neutral-500 mt-0.5">
            Writes: {metrics.effectiveWriteRps.toLocaleString()}/s
          </div>
        </div>
      </div>

      {/* Summary Telemetry & Bottleneck Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/50 p-4">
        <div className="flex items-start gap-2.5 text-xs">
          {metrics.status === "healthy" ? (
            <Activity className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <ShieldAlert
              className={cn(
                "w-4 h-4 shrink-0 mt-0.5",
                metrics.status === "critical" ? "text-rose-400" : "text-amber-400"
              )}
            />
          )}
          <div>
            <div
              className={cn(
                "font-semibold",
                metrics.status === "healthy"
                  ? "text-emerald-300"
                  : metrics.status === "critical"
                  ? "text-rose-300"
                  : "text-amber-300"
              )}
            >
              {isAr ? metrics.bottleneckAr : metrics.bottleneckEn}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0 text-xs font-mono">
          <div>
            <span className="text-neutral-500">P95 Latency: </span>
            <span className="text-white font-bold">{metrics.p95LatencyMs} ms</span>
          </div>
          <div>
            <span className="text-neutral-500">SLA: </span>
            <span className="text-indigo-300 font-bold">{metrics.sla}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
