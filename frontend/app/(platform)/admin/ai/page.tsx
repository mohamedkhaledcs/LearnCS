"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AiService } from "@/lib/api/ai.service";
import { getApiErrorMessage } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { AiMentorLogo } from "@/components/ai/ai-mentor-logo";
import type {
  AdminAiTelemetryResponseDto,
  AiLayerSnapshotDto,
  AiLayerTestResultDto,
  BuildCustomModelResultDto,
  OllamaInspectionDto,
  SftDatasetStatsDto,
  UpdateAiLayerConfigDto
} from "@/types/ai";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  Download,
  FlaskConical,
  Hammer,
  HardDrive,
  KeyRound,
  Loader2,
  Lock,
  RefreshCw,
  Save,
  ShieldCheck,
  Sparkles,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils/utils";

interface LayerFormState {
  provider: string;
  modelName: string;
  apiKey: string;
  endpoint: string;
  enabled: boolean;
  clearApiKey: boolean;
  hasApiKey: boolean;
  apiKeyPreview?: string | null;
}

const PROVIDER_PRESETS: Array<{ value: string; label: string; defaultModel: string; defaultEndpoint?: string }> = [
  { value: "none", label: "Disabled / Unconfigured (none)", defaultModel: "" },
  { value: "gemini", label: "Google Gemini API", defaultModel: "gemini-2.5-flash" },
  { value: "openai", label: "OpenAI API", defaultModel: "gpt-4o-mini", defaultEndpoint: "https://api.openai.com/v1/chat/completions" },
  { value: "anthropic", label: "Anthropic Claude API", defaultModel: "claude-3-5-haiku-latest", defaultEndpoint: "https://api.anthropic.com/v1/messages" },
  { value: "groq", label: "Groq Fast Cloud (OpenAI-Compat)", defaultModel: "llama-3.3-70b-versatile", defaultEndpoint: "https://api.groq.com/openai/v1/chat/completions" },
  { value: "openrouter", label: "OpenRouter Gateway", defaultModel: "meta-llama/llama-3.3-70b-instruct:free", defaultEndpoint: "https://openrouter.ai/api/v1/chat/completions" },
  { value: "deepseek", label: "DeepSeek API", defaultModel: "deepseek-chat", defaultEndpoint: "https://api.deepseek.com/chat/completions" },
  { value: "together", label: "Together AI", defaultModel: "meta-llama/Llama-3.3-70B-Instruct-Turbo", defaultEndpoint: "https://api.together.xyz/v1/chat/completions" },
  { value: "ollama", label: "Ollama Local Server (No Key Needed)", defaultModel: "qwen2.5-coder:7b", defaultEndpoint: "http://localhost:11434/v1/chat/completions" },
  { value: "lmstudio", label: "LM Studio Local Server (No Key Needed)", defaultModel: "local-model", defaultEndpoint: "http://localhost:1234/v1/chat/completions" }
];

function toFormState(layer?: AiLayerSnapshotDto): LayerFormState {
  return {
    provider: layer?.provider || "none",
    modelName: layer?.modelName || "",
    apiKey: "",
    endpoint: layer?.endpoint || "",
    enabled: layer?.enabled ?? true,
    clearApiKey: false,
    hasApiKey: layer?.hasApiKey ?? false,
    apiKeyPreview: layer?.apiKeyPreview ?? null
  };
}

function StatusPill({ status, cooldown }: { status: string; cooldown: number }) {
  switch (status) {
    case "ready":
      return <Badge className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Ready</Badge>;
    case "local":
      return <Badge className="bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">Local Ready</Badge>;
    case "always_on":
      return <Badge className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Always On (L4 RAG)</Badge>;
    case "cooldown":
      return <Badge className="bg-amber-500/20 text-amber-300 border border-amber-500/35">Cooldown ({cooldown}s)</Badge>;
    case "disabled":
      return <Badge variant="secondary" className="text-zinc-400">Disabled</Badge>;
    default:
      return <Badge variant="outline" className="text-zinc-400 border-white/10">Unconfigured</Badge>;
  }
}

export default function AdminAiGovernancePage() {
  const { user } = useAuth();
  const isAdminOrOwner = Boolean(user?.roles?.some((r) => r === "Admin" || r === "SuperAdmin"));

  const [data, setData] = useState<AdminAiTelemetryResponseDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testingLayer, setTestingLayer] = useState<number | "all" | null>(null);
  const [resetting, setResetting] = useState(false);
  const [banner, setBanner] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [testResults, setTestResults] = useState<AiLayerTestResultDto[]>([]);

  const [l1, setL1] = useState<LayerFormState>(() => toFormState());
  const [l2, setL2] = useState<LayerFormState>(() => toFormState());
  const [l3, setL3] = useState<LayerFormState>(() => toFormState());
  const [enableL4, setEnableL4] = useState(true);
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(1200);

  // Local Model Foundry (Ollama) + SFT Dataset Exporter state
  const [ollamaInfo, setOllamaInfo] = useState<OllamaInspectionDto | null>(null);
  const [ollamaEndpointInput, setOllamaEndpointInput] = useState("http://localhost:11434");
  const [inspectingOllama, setInspectingOllama] = useState(false);
  const [baseModelInput, setBaseModelInput] = useState("qwen2.5-coder:7b");
  const [customModelInput, setCustomModelInput] = useState("learncs-mentor:latest");
  const [buildingModel, setBuildingModel] = useState(false);
  const [pullingModel, setPullingModel] = useState(false);
  const [buildResult, setBuildResult] = useState<BuildCustomModelResultDto | null>(null);
  const [sftStats, setSftStats] = useState<SftDatasetStatsDto | null>(null);
  const [downloadingFormat, setDownloadingFormat] = useState<"chatml" | "sharegpt" | null>(null);

  const hydrateForms = (payload: AdminAiTelemetryResponseDto) => {
    const layers = payload.snapshot.layers || [];
    setL1(toFormState(layers.find((x) => x.layerNumber === 1)));
    setL2(toFormState(layers.find((x) => x.layerNumber === 2)));
    setL3(toFormState(layers.find((x) => x.layerNumber === 3)));
    setEnableL4(payload.snapshot.enableGuidedFallback);
    setTemperature(payload.snapshot.temperature);
    setMaxTokens(payload.snapshot.maxTokens);
  };

  const fetchConfig = useCallback(async () => {
    setLoading(true);
    try {
      const [res, stats] = await Promise.all([
        AiService.getAdminConfig(),
        AiService.getDatasetStats().catch(() => null)
      ]);
      setData(res);
      hydrateForms(res);
      if (stats) setSftStats(stats);
    } catch (err) {
      setBanner({ kind: "err", text: getApiErrorMessage(err, "Failed to load AI runtime configuration.") });
    } finally {
      setLoading(false);
    }
  }, []);

  const handleInspectOllama = async () => {
    setInspectingOllama(true);
    try {
      const info = await AiService.inspectOllama(ollamaEndpointInput.trim() || undefined);
      setOllamaInfo(info);
      if (info.models.length > 0 && !info.models.some((m) => m.name === baseModelInput)) {
        const firstBase = info.models.find((m) => !m.name.startsWith("learncs-mentor")) || info.models[0];
        if (firstBase) setBaseModelInput(firstBase.name);
      }
    } catch (err) {
      setBanner({ kind: "err", text: getApiErrorMessage(err, "Failed to inspect local Ollama server.") });
    } finally {
      setInspectingOllama(false);
    }
  };

  const handlePullBaseModel = async () => {
    if (!baseModelInput.trim() || pullingModel) return;
    setPullingModel(true);
    setBanner(null);
    try {
      const res = await AiService.pullOllamaModel({
        modelName: baseModelInput.trim(),
        endpoint: ollamaEndpointInput.trim() || undefined
      });
      setBanner({ kind: res.succeeded ? "ok" : "err", text: res.message });
      if (res.succeeded) await handleInspectOllama();
    } catch (err) {
      setBanner({ kind: "err", text: getApiErrorMessage(err, "Failed to pull model into Ollama.") });
    } finally {
      setPullingModel(false);
    }
  };

  const handleBuildCustomModel = async () => {
    if (!baseModelInput.trim() || buildingModel) return;
    setBuildingModel(true);
    setBanner(null);
    try {
      const res = await AiService.buildCustomOllamaModel({
        baseModel: baseModelInput.trim(),
        customModelName: customModelInput.trim() || "learncs-mentor:latest",
        endpoint: ollamaEndpointInput.trim() || undefined
      });
      setBuildResult(res);
      setBanner({ kind: res.succeeded ? "ok" : "err", text: res.statusMessage });
      if (res.succeeded) await handleInspectOllama();
    } catch (err) {
      setBanner({ kind: "err", text: getApiErrorMessage(err, "Failed to build custom learncs-mentor model.") });
    } finally {
      setBuildingModel(false);
    }
  };

  const handleBindCustomModelToLayer3 = () => {
    setL3((prev) => ({
      ...prev,
      provider: "ollama",
      modelName: customModelInput.trim() || "learncs-mentor:latest",
      endpoint: `${ollamaEndpointInput.trim().replace(/\/$/, "")}/v1/chat/completions`,
      enabled: true
    }));
    setBanner({
      kind: "ok",
      text: "Layer 3 form filled with Ollama custom model settings. Click 'Save 4-Layer Configuration' to activate!"
    });
  };

  const handleDownloadDataset = async (format: "chatml" | "sharegpt") => {
    setDownloadingFormat(format);
    try {
      await AiService.downloadSftDataset(format);
      setBanner({ kind: "ok", text: `Exported learncs_sft_${format}.jsonl training dataset cleanly.` });
    } catch (err) {
      setBanner({ kind: "err", text: getApiErrorMessage(err, "Failed to export training JSONL dataset.") });
    } finally {
      setDownloadingFormat(null);
    }
  };

  useEffect(() => {
    if (isAdminOrOwner) {
      fetchConfig();
    } else {
      setLoading(false);
    }
  }, [isAdminOrOwner, fetchConfig]);

  if (!isAdminOrOwner) {
    return (
      <Card className="border-red-500/30 bg-zinc-950/90 max-w-lg mx-auto">
        <CardContent className="p-8 text-center space-y-3">
          <Lock className="w-8 h-8 text-red-400 mx-auto" />
          <h2 className="text-lg font-bold text-white">Restricted to Admin / SuperAdmin</h2>
          <p className="text-xs text-zinc-400">
            API keys, provider endpoints, and circuit-breaker controls are limited to Admin and SuperAdmin accounts.
          </p>
        </CardContent>
      </Card>
    );
  }

  const updateLayerField = (
    setter: React.Dispatch<React.SetStateAction<LayerFormState>>,
    field: keyof LayerFormState,
    val: string | boolean
  ) => {
    setter((prev) => {
      if (field === "provider" && typeof val === "string") {
        const preset = PROVIDER_PRESETS.find((p) => p.value === val);
        return {
          ...prev,
          provider: val,
          modelName: val === "none" ? "" : (preset?.defaultModel || prev.modelName),
          endpoint: preset?.defaultEndpoint || ""
        };
      }
      return { ...prev, [field]: val } as LayerFormState;
    });
  };

  const toUpdateDto = (form: LayerFormState): UpdateAiLayerConfigDto => ({
    provider: form.provider,
    modelName: form.modelName,
    apiKey: form.apiKey.trim() || undefined,
    endpoint: form.endpoint.trim() || undefined,
    enabled: form.enabled,
    clearApiKey: form.clearApiKey
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setBanner(null);
    try {
      const updated = await AiService.saveAdminConfig({
        primary: toUpdateDto(l1),
        secondary: toUpdateDto(l2),
        tertiary: toUpdateDto(l3),
        enableGuidedFallback: enableL4,
        temperature: Number(temperature) || 0.7,
        maxTokens: Number(maxTokens) || 1200
      });
      setData((prev) => (prev ? { ...prev, snapshot: updated } : prev));
      const fullReload = await AiService.getAdminConfig();
      setData(fullReload);
      hydrateForms(fullReload);
      setBanner({
        kind: "ok",
        text: "Multi-layer AI pipeline saved cleanly to PostgreSQL and circuit breakers reset."
      });
    } catch (err) {
      setBanner({ kind: "err", text: getApiErrorMessage(err, "Failed to save AI configuration.") });
    } finally {
      setSaving(false);
    }
  };

  const handleTest = async (layer?: number) => {
    setTestingLayer(layer ?? "all");
    setBanner(null);
    try {
      const res = await AiService.testAdminPipeline(layer);
      setTestResults(res.results);
      setData((prev) => (prev ? { ...prev, snapshot: res.snapshot } : prev));
    } catch (err) {
      setBanner({ kind: "err", text: getApiErrorMessage(err, "Pipeline probe test failed.") });
    } finally {
      setTestingLayer(null);
    }
  };

  const handleResetBreakers = async () => {
    setResetting(true);
    setBanner(null);
    try {
      const snap = await AiService.resetCircuitBreakers();
      setData((prev) => (prev ? { ...prev, snapshot: snap } : prev));
      setBanner({ kind: "ok", text: "All circuit breakers cleared." });
    } catch (err) {
      setBanner({ kind: "err", text: getApiErrorMessage(err, "Failed to reset circuit breakers.") });
    } finally {
      setResetting(false);
    }
  };

  if (loading || !data) {
    return (
      <div className="py-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  const snap = data.snapshot;
  const usage = data.usage;

  const layerForms = [
    { num: 1, title: "Layer 1 - Primary Cloud Provider", subtitle: "First tier tried for every chat request.", form: l1, setter: setL1 },
    { num: 2, title: "Layer 2 - Secondary Failover Provider", subtitle: "Automatic fallback when Layer 1 hits 429 quota or errors.", form: l2, setter: setL2 },
    { num: 3, title: "Layer 3 - Tertiary / Local Ollama Engine", subtitle: "Third cloud provider or local self-hosted model.", form: l3, setter: setL3 }
  ];

  return (
    <div className="space-y-6 pb-10">
      {banner && (
        <div
          className={cn(
            "rounded-2xl border px-4 py-3 text-sm flex items-center justify-between gap-3",
            banner.kind === "ok"
              ? "border-emerald-500/35 bg-emerald-950/25 text-emerald-200"
              : "border-rose-500/35 bg-rose-950/25 text-rose-200"
          )}
        >
          <div className="flex items-center gap-2">
            {banner.kind === "ok" ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
            <span>{banner.text}</span>
          </div>
          <button type="button" onClick={() => setBanner(null)} className="text-xs opacity-70 hover:opacity-100">
            Dismiss
          </button>
        </div>
      )}

      {/* Telemetry Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-white/10 bg-zinc-950/90">
          <CardContent className="p-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Active Pipeline</span>
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-sm font-bold text-white break-words">{snap.activePipelineSummary || "learncs-rag"}</div>
            <p className="text-[11px] text-zinc-500">
              {snap.isAnyExternalLayerConfigured ? "Live LLM + RAG Failover" : "Layer 4 Knowledge RAG Engine"}
            </p>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-zinc-950/90">
          <CardContent className="p-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>AI Conversations</span>
              <AiMentorLogo className="w-4 h-4" />
            </div>
            <div className="text-2xl font-black text-white tabular-nums">{usage.totalConversations}</div>
            <p className="text-[11px] text-zinc-500">Persisted threads across learners</p>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-zinc-950/90">
          <CardContent className="p-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Assistant Replies</span>
              <Activity className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-white tabular-nums">
              {usage.totalAssistantReplies}
              <span className="text-xs font-normal text-emerald-400 ms-2">({usage.repliesLast24Hours} in 24h)</span>
            </div>
            <p className="text-[11px] text-zinc-500">Successful responses generated</p>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-zinc-950/90">
          <CardContent className="p-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Tokens Consumed</span>
              <Zap className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-black text-white tabular-nums">{usage.totalTokensUsed.toLocaleString()}</div>
            <p className="text-[11px] text-zinc-500">Across external cloud providers</p>
          </CardContent>
        </Card>
      </div>

      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-zinc-950/90 p-4">
        <div className="flex items-center gap-2.5 text-sm">
          <Cpu className="w-5 h-5 text-indigo-400" />
          <div>
            <div className="font-bold text-white">4-Layer Resilience & Zero-Downtime Routing</div>
            <div className="text-xs text-zinc-400">
              Requests try Layer 1 -&gt; Layer 2 -&gt; Layer 3 (with 45s circuit breakers on failures/429) -&gt; Layer 4 Curriculum RAG.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={resetting}
            onClick={handleResetBreakers}
            className="border-white/10 text-zinc-200 hover:bg-white/10"
          >
            {resetting ? <Loader2 className="w-3.5 h-3.5 me-1.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5 me-1.5" />}
            Reset Circuit Breakers
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={testingLayer !== null}
            onClick={() => handleTest()}
            className="border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/15"
          >
            {testingLayer === "all" ? (
              <Loader2 className="w-3.5 h-3.5 me-1.5 animate-spin" />
            ) : (
              <FlaskConical className="w-3.5 h-3.5 me-1.5" />
            )}
            Test Full Pipeline
          </Button>
        </div>
      </div>

      {/* Live Probe Output */}
      {testResults.length > 0 && (
        <Card className="border-indigo-500/30 bg-zinc-950/90">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-indigo-400" />
              Latest Pipeline Health Probe Results
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {testResults.map((r) => (
              <div
                key={r.layerNumber}
                className={cn(
                  "rounded-xl border p-3.5 text-xs space-y-1.5",
                  r.succeeded
                    ? "border-emerald-500/30 bg-emerald-950/15"
                    : r.isConfigured
                      ? "border-rose-500/30 bg-rose-950/15"
                      : "border-white/10 bg-black/30 opacity-75"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-white">{r.layerName}</span>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-zinc-400">{r.latencyMs}ms</span>
                    <Badge variant={r.succeeded ? "success" : r.isConfigured ? "destructive" : "secondary"}>
                      {r.succeeded ? "PASS" : r.isConfigured ? "FAIL" : "SKIPPED"}
                    </Badge>
                  </div>
                </div>
                <div className="text-zinc-400 font-mono text-[11px]">
                  {r.provider} / {r.modelName || "-"}
                </div>
                {r.sampleOutput && (
                  <p className="text-zinc-200 bg-black/40 rounded-lg p-2 border border-white/5 line-clamp-3">
                    {r.sampleOutput}
                  </p>
                )}
                {r.errorMessage && <p className="text-rose-300">{r.errorMessage}</p>}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Configuration Form */}
      <form onSubmit={handleSave} className="space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {layerForms.map(({ num, title, subtitle, form, setter }) => {
            const liveSnap = snap.layers.find((x) => x.layerNumber === num);
            return (
              <Card key={num} className="border-white/10 bg-zinc-950/90 flex flex-col justify-between">
                <CardHeader className="pb-3 border-b border-white/5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-base">{title}</CardTitle>
                      <CardDescription className="text-xs mt-0.5">{subtitle}</CardDescription>
                    </div>
                    {liveSnap && <StatusPill status={liveSnap.status} cooldown={liveSnap.cooldownRemainingSeconds} />}
                  </div>
                  {liveSnap && (
                    <div className="flex flex-wrap items-center gap-3 pt-2 text-[11px] font-mono text-zinc-400">
                      <span>Req: {liveSnap.totalRequests}</span>
                      <span className="text-emerald-400">OK: {liveSnap.successCount}</span>
                      <span className="text-rose-400">Err: {liveSnap.failureCount}</span>
                      {liveSnap.lastLatencyMs != null && <span>{liveSnap.lastLatencyMs}ms</span>}
                    </div>
                  )}
                </CardHeader>

                <CardContent className="p-4 space-y-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-300 font-medium">Layer Enabled</span>
                    <input
                      type="checkbox"
                      checked={form.enabled}
                      onChange={(e) => updateLayerField(setter, "enabled", e.target.checked)}
                      className="h-4 w-4 accent-indigo-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-zinc-400 block">Provider Vendor</label>
                    <select
                      value={form.provider}
                      onChange={(e) => updateLayerField(setter, "provider", e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-zinc-900 px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      {PROVIDER_PRESETS.map((p) => (
                        <option key={p.value} value={p.value}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-zinc-400 block">Model ID</label>
                    <Input
                      value={form.modelName}
                      onChange={(e) => updateLayerField(setter, "modelName", e.target.value)}
                      placeholder="gemini-2.5-flash / gpt-4o-mini / qwen2.5-coder:7b"
                      className="h-9 text-xs bg-zinc-900 border-white/10 font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-zinc-400 flex items-center gap-1">
                        <KeyRound className="w-3 h-3" /> API Key
                      </label>
                      {form.hasApiKey && form.apiKeyPreview && (
                        <span className="text-[10px] font-mono text-emerald-400">Saved: {form.apiKeyPreview}</span>
                      )}
                    </div>
                    <Input
                      type="password"
                      value={form.apiKey}
                      onChange={(e) => updateLayerField(setter, "apiKey", e.target.value)}
                      placeholder={
                        form.provider === "ollama" || form.provider === "lmstudio"
                          ? "Not required for local inference"
                          : form.hasApiKey
                            ? "Leave blank to keep stored secret..."
                            : "Paste API key here..."
                      }
                      className="h-9 text-xs bg-zinc-900 border-white/10 font-mono"
                    />
                    {form.hasApiKey && (
                      <label className="inline-flex items-center gap-1.5 text-[11px] text-rose-300 pt-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.clearApiKey}
                          onChange={(e) => updateLayerField(setter, "clearApiKey", e.target.checked)}
                          className="accent-rose-500"
                        />
                        Clear saved key on save
                      </label>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-zinc-400 block">Custom Endpoint URL (Optional)</label>
                    <Input
                      value={form.endpoint}
                      onChange={(e) => updateLayerField(setter, "endpoint", e.target.value)}
                      placeholder="Auto-resolved per provider if blank"
                      className="h-9 text-xs bg-zinc-900 border-white/10 font-mono"
                    />
                  </div>

                  {liveSnap?.lastError && (
                    <div className="rounded-lg border border-rose-500/30 bg-rose-950/20 p-2 text-[11px] text-rose-300">
                      Last Error: {liveSnap.lastError}
                    </div>
                  )}

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={testingLayer !== null}
                    onClick={() => handleTest(num)}
                    className="w-full border-white/10 text-zinc-200 hover:bg-white/10 mt-1"
                  >
                    {testingLayer === num ? (
                      <Loader2 className="w-3.5 h-3.5 me-1.5 animate-spin" />
                    ) : (
                      <FlaskConical className="w-3.5 h-3.5 me-1.5" />
                    )}
                    Test Layer {num}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Layer 4 RAG + Global Hyperparameters */}
        <Card className="border-indigo-500/30 bg-zinc-950/90">
          <CardContent className="p-5 grid grid-cols-1 md:grid-cols-4 gap-5 items-end">
            <div className="md:col-span-2 space-y-1.5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-bold text-white">Layer 4 - LearnCS Curriculum Knowledge Engine (RAG)</span>
              </div>
              <p className="text-xs text-zinc-400">
                Indexes all 80 units, 247 sessions, pitfalls, and code examples in EN/AR to ground cloud prompts AND answer seamlessly when cloud layers are offline or exhausted.
              </p>
              <label className="inline-flex items-center gap-2 text-xs text-zinc-200 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableL4}
                  onChange={(e) => setEnableL4(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600"
                />
                Keep Layer 4 Zero-Downtime Knowledge Engine Active
              </label>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-zinc-400 block">Temperature (0.0 - 1.5)</label>
              <Input
                type="number"
                step="0.1"
                min="0"
                max="1.5"
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                className="h-9 text-xs bg-zinc-900 border-white/10 font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-zinc-400 block">Max Output Tokens</label>
              <Input
                type="number"
                step="50"
                min="150"
                max="8192"
                value={maxTokens}
                onChange={(e) => setMaxTokens(parseInt(e.target.value, 10))}
                className="h-9 text-xs bg-zinc-900 border-white/10 font-mono"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-zinc-500">
            Active Model Breakdown:{" "}
            {usage.modelBreakdown.length === 0
              ? "No recorded replies yet"
              : usage.modelBreakdown.map((m) => `${m.model} (${m.count})`).join(" • ")}
          </div>
          <Button
            type="submit"
            disabled={saving}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 h-10 rounded-xl font-semibold"
          >
            {saving ? <Loader2 className="w-4 h-4 me-2 animate-spin" /> : <Save className="w-4 h-4 me-2" />}
            Save 4-Layer Configuration
          </Button>
        </div>
      </form>

      {/* Local AI Model Foundry (Ollama) + SFT Fine-Tuning Dataset Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
        {/* Card 1: Custom Local Ollama Model Foundry */}
        <Card className="border-cyan-500/30 bg-zinc-950/90">
          <CardHeader className="pb-3 border-b border-white/5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  <Hammer className="w-4 h-4 text-cyan-400" />
                  LearnCS Local Model Foundry (Ollama)
                </CardTitle>
                <CardDescription className="text-xs mt-1">
                  Build & run a dedicated offline `learncs-mentor:latest` model locally with zero token costs.
                </CardDescription>
              </div>
              {ollamaInfo && (
                <Badge
                  className={
                    ollamaInfo.isReachable
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                      : "bg-zinc-800 text-zinc-400 border border-white/10"
                  }
                >
                  {ollamaInfo.isReachable ? "Ollama Online" : "Offline"}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-5 space-y-4 text-xs">
            <div className="flex items-end gap-2">
              <div className="flex-1 space-y-1">
                <label className="text-zinc-400 block">Ollama Host URL</label>
                <Input
                  value={ollamaEndpointInput}
                  onChange={(e) => setOllamaEndpointInput(e.target.value)}
                  className="h-9 text-xs bg-zinc-900 border-white/10 font-mono"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                disabled={inspectingOllama}
                onClick={handleInspectOllama}
                className="h-9 border-cyan-500/35 text-cyan-300 hover:bg-cyan-500/10"
              >
                {inspectingOllama ? <Loader2 className="w-3.5 h-3.5 me-1.5 animate-spin" /> : <HardDrive className="w-3.5 h-3.5 me-1.5" />}
                Inspect Models
              </Button>
            </div>

            {ollamaInfo && (
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-2">
                {ollamaInfo.isReachable ? (
                  ollamaInfo.models.length === 0 ? (
                    <p className="text-zinc-400">Ollama reachable at `{ollamaInfo.endpoint}`, no local GGUF models pulled yet.</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {ollamaInfo.models.map((m) => (
                        <button
                          key={m.name}
                          type="button"
                          onClick={() => setBaseModelInput(m.name)}
                          className={cn(
                            "px-2 py-1 rounded-lg border font-mono text-[11px] transition-colors",
                            baseModelInput === m.name
                              ? "border-cyan-400 bg-cyan-500/15 text-cyan-200"
                              : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/25"
                          )}
                        >
                          {m.name} ({(m.sizeBytes / 1_073_741_824).toFixed(1)} GB)
                        </button>
                      ))}
                    </div>
                  )
                ) : (
                  <p className="text-amber-300">{ollamaInfo.errorMessage}</p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-zinc-400 block">Base Weights Model</label>
                <Input
                  value={baseModelInput}
                  onChange={(e) => setBaseModelInput(e.target.value)}
                  placeholder="qwen2.5-coder:7b"
                  className="h-9 text-xs bg-zinc-900 border-white/10 font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-zinc-400 block">Target LearnCS Model Tag</label>
                <Input
                  value={customModelInput}
                  onChange={(e) => setCustomModelInput(e.target.value)}
                  placeholder="learncs-mentor:latest"
                  className="h-9 text-xs bg-zinc-900 border-white/10 font-mono"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={pullingModel}
                onClick={handlePullBaseModel}
                className="border-white/10 text-zinc-200 hover:bg-white/10"
              >
                {pullingModel ? <Loader2 className="w-3.5 h-3.5 me-1.5 animate-spin" /> : <Download className="w-3.5 h-3.5 me-1.5" />}
                Pull Base Model
              </Button>
              <Button
                type="button"
                disabled={buildingModel}
                onClick={handleBuildCustomModel}
                className="bg-cyan-600 hover:bg-cyan-500 text-white"
              >
                {buildingModel ? <Loader2 className="w-3.5 h-3.5 me-1.5 animate-spin" /> : <Hammer className="w-3.5 h-3.5 me-1.5" />}
                Build Custom `learncs-mentor`
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleBindCustomModelToLayer3}
                className="border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/15"
              >
                Bind to Layer 3
              </Button>
            </div>

            {buildResult && (
              <pre className="rounded-xl border border-white/10 bg-black/60 p-3 text-[11px] font-mono text-cyan-200 overflow-x-auto max-h-40">
                {buildResult.modelfilePreview}
              </pre>
            )}
          </CardContent>
        </Card>

        {/* Card 2: Genuine SFT Fine-Tuning JSONL Dataset Generator */}
        <Card className="border-indigo-500/30 bg-zinc-950/90">
          <CardHeader className="pb-3 border-b border-white/5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  <Database className="w-4 h-4 text-indigo-400" />
                  SFT Fine-Tuning Dataset Studio (JSONL)
                </CardTitle>
                <CardDescription className="text-xs mt-1">
                  Export verified bilingual EN/AR curriculum explanations, code walkthroughs & QBank reasoning pairs to fine-tune your own LoRA weights (Unsloth / Axolotl / OpenAI SFT).
                </CardDescription>
              </div>
              {sftStats && (
                <Badge className="bg-indigo-500/20 text-indigo-300 border border-indigo-400/35 tabular-nums">
                  {sftStats.totalTrainingExamples.toLocaleString()} Pairs
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-5 space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-0.5">
                <div className="text-zinc-400 text-[11px]">Unit & Session Pairs</div>
                <div className="text-lg font-bold text-white tabular-nums">
                  {sftStats ? sftStats.unitSessionPairs.toLocaleString() : "-"}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-0.5">
                <div className="text-zinc-400 text-[11px]">QBank Reasoning Pairs</div>
                <div className="text-lg font-bold text-white tabular-nums">
                  {sftStats ? sftStats.quizSocraticPairs.toLocaleString() : "-"}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-0.5">
                <div className="text-zinc-400 text-[11px]">Code Walkthroughs</div>
                <div className="text-lg font-bold text-white tabular-nums">
                  {sftStats ? sftStats.codeReviewPairs.toLocaleString() : "-"}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/30 p-3.5 text-zinc-300 leading-relaxed space-y-1.5">
              <p className="font-semibold text-white">How to Train Your Own Standalone Model Weights:</p>
              <p>
                1. Download <code className="text-indigo-300">learncs_sft_chatml.jsonl</code> below (generated directly from LearnCS PostgreSQL tables).
              </p>
              <p>
                2. Fine-tune <code className="text-cyan-300">Qwen2.5-Coder-7B</code> via Unsloth/QLoRA in ~25 min on one GPU, convert to <code className="text-cyan-300">.gguf</code>, load into Ollama, and bind it to Layer 1/3 above.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                disabled={downloadingFormat !== null}
                onClick={() => handleDownloadDataset("chatml")}
                className="bg-indigo-600 hover:bg-indigo-500 text-white"
              >
                {downloadingFormat === "chatml" ? (
                  <Loader2 className="w-3.5 h-3.5 me-1.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5 me-1.5" />
                )}
                Download ChatML JSONL (OpenAI / Unsloth)
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={downloadingFormat !== null}
                onClick={() => handleDownloadDataset("sharegpt")}
                className="border-white/10 text-zinc-200 hover:bg-white/10"
              >
                {downloadingFormat === "sharegpt" ? (
                  <Loader2 className="w-3.5 h-3.5 me-1.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5 me-1.5" />
                )}
                Download ShareGPT JSONL (Axolotl)
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
