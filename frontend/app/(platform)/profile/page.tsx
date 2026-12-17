"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/i18n-context";
import { pickLocalized } from "@/lib/i18n/platform-labels";
import { CountryCityFields } from "@/components/platform/country-city-fields";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  User as UserIcon,
  Calendar,
  Award,
  Flame,
  Sparkles,
  Crown,
  BookOpen,
  Settings,
  Loader2,
  MapPin,
  Globe,
  Pencil,
  Mail,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

interface UserMeDto {
  id: string;
  username: string;
  email: string;
  roles: string[];
}

interface UserProfileResponse {
  userId: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName?: string | null;
  displayName?: string | null;
  bio?: string | null;
  country?: string | null;
  city?: string | null;
  timezone?: string | null;
  website?: string | null;
  joinedAt?: string | null;
}

interface UserSettingsDto {
  language: string;
  theme: string;
}

interface SubscriptionSummaryDto {
  planId: string;
  planName: string;
  status: string;
}

interface DashboardPathSummary {
  id: string;
  title: { en: string; ar: string };
  completedUnits: number;
  totalUnits: number;
  progressPercent: number;
}

interface DashboardResponse {
  totalXp: number;
  level: string;
  currentStreak: number;
  longestStreak: number;
  completedUnitsCount: number;
  totalUnitsCount: number;
  pathSummaries: DashboardPathSummary[];
}

interface AchievementItem {
  id: string;
  name: string;
  titleAr: string;
  category: string;
  xpReward: number;
  unlocked: boolean;
  earnedAt?: string | null;
}

export default function ProfilePage() {
  const { language: lang } = useI18n();
  const { refreshUser } = useAuth();
  const isAr = lang === "ar";

  const [me, setMe] = useState<UserMeDto | null>(null);
  const [profile, setProfile] = useState<UserProfileResponse | null>(null);
  const [settings, setSettings] = useState<UserSettingsDto | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionSummaryDto | null>(null);
  const [dash, setDash] = useState<DashboardResponse | null>(null);
  const [achievements, setAchievements] = useState<AchievementItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editOpen, setEditOpen] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [editFeedback, setEditFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [timezone, setTimezone] = useState("");
  const [website, setWebsite] = useState("");
  const [bio, setBio] = useState("");

  const openEditModal = () => {
    setFirstName(profile?.firstName || "");
    setLastName(profile?.lastName || "");
    setDisplayName(profile?.displayName || "");
    setEmail(profile?.email || me?.email || "");
    setCountry(profile?.country || "");
    setCity(profile?.city || "");
    setTimezone(profile?.timezone || "");
    setWebsite(profile?.website || "");
    setBio(profile?.bio || "");
    setEditFeedback(null);
    setEditOpen(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingEdit) return;
    if (!firstName.trim() || !lastName.trim()) {
      setEditFeedback({
        type: "err",
        text: isAr ? "الاسم الأول واسم العائلة مطلوبان." : "First and last name are required."
      });
      return;
    }
    setSavingEdit(true);
    setEditFeedback(null);
    try {
      const res = await apiClient.put<UserProfileResponse>("/api/users/me/profile", {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        displayName: displayName.trim() || null,
        email: email.trim() || null,
        bio: bio.trim() || null,
        country: country.trim() || null,
        city: city.trim() || null,
        timezone: timezone.trim() || null,
        website: website.trim() || null
      });
      setProfile(res.data);
      setMe((prev) => (prev ? { ...prev, email: res.data.email } : prev));
      await refreshUser();
      setEditFeedback({
        type: "ok",
        text: isAr ? "تم تحديث الملف والبريد ومزامنة الاسم في المنصة بنجاح." : "Profile and email updated & synced across the platform."
      });
      setTimeout(() => setEditOpen(false), 650);
    } catch (err: any) {
      setEditFeedback({
        type: "err",
        text: getApiErrorMessage(err, isAr ? "تعذر حفظ التغييرات." : "Could not save profile changes.")
      });
    } finally {
      setSavingEdit(false);
    }
  };

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [meRes, profRes, settRes, subRes, dashRes, achRes] = await Promise.all([
          apiClient.get<UserMeDto>("/api/users/me"),
          apiClient.get<UserProfileResponse>("/api/users/me/profile"),
          apiClient.get<UserSettingsDto>("/api/users/me/settings").catch(() => null),
          apiClient.get<SubscriptionSummaryDto>("/api/subscriptions/my").catch(() => null),
          apiClient.get<DashboardResponse>("/api/progress/dashboard"),
          apiClient.get<{ achievements: AchievementItem[] }>("/api/achievements/my")
        ]);
        if (!active) return;
        setMe(meRes.data);
        setProfile(profRes.data);
        if (settRes?.data) setSettings(settRes.data);
        if (subRes?.data) setSubscription(subRes.data);
        setDash(dashRes.data);
        setAchievements((achRes.data?.achievements || []).filter((a) => a.unlocked));
      } catch (err: any) {
        if (active) {
          setError(
            getApiErrorMessage(err, isAr ? "تعذر تحميل الملف الشخصي." : "Could not load user profile.")
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
    // Load once on mount cleanly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  const displayTitle =
    profile?.displayName || profile?.fullName || profile?.username || me?.username || "Learner";

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16" dir={isAr ? "rtl" : "ltr"}>
      {error && (
        <div className="rounded-2xl border border-rose-500/35 bg-rose-950/25 p-4 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Profile Identity Header */}
      <Card className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-slate-900/90 via-slate-950/95 to-indigo-950/25 shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -end-16 h-60 w-60 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -start-16 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl" />
        <CardContent className="relative p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500/30 to-violet-600/30 border border-indigo-400/35 flex items-center justify-center text-indigo-200 shrink-0 shadow-lg shadow-indigo-500/20">
              <UserIcon className="h-8 w-8" />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold">{displayTitle}</h1>
                {(me?.roles || []).map((r) => (
                  <Badge key={r} variant="secondary" className="text-xs">{r}</Badge>
                ))}
                {subscription && (
                  <Badge variant="outline" className="gap-1 text-xs border-amber-500/40 text-amber-300">
                    <Crown className="h-3 w-3" />
                    {subscription.planName}
                  </Badge>
                )}
                {settings?.language && (
                  <Badge variant="outline" className="gap-1 text-xs border-emerald-500/40 text-emerald-300">
                    <Globe className="h-3 w-3" />
                    {settings.language === "ar" ? "العربية" : "English"}
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                @{profile?.username || me?.username} • {profile?.email || me?.email}
              </p>
              {profile?.bio && (
                <p className="text-sm text-slate-300 max-w-2xl pt-1">{profile.bio}</p>
              )}
              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-1">
                {profile?.joinedAt && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {isAr ? "عضو منذ " : "Joined "}
                    {new Date(profile.joinedAt).toLocaleDateString(isAr ? "ar-EG" : "en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </span>
                )}
                {(profile?.city || profile?.country) && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {[profile.city, profile.country].filter(Boolean).join(", ")}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              onClick={openEditModal}
              className="bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              <Pencil className="h-4 w-4 me-2" />
              {isAr ? "تعديل البيانات والبريد" : "Edit Name & Email"}
            </Button>
            <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10 text-white">
              <Link href="/settings">
                <Settings className="h-4 w-4 me-2" />
                {isAr ? "الإعدادات المتقدمة" : "Settings"}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="group relative overflow-hidden rounded-2xl border border-indigo-500/25 bg-slate-900/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/45 hover:shadow-[0_12px_36px_rgba(99,102,241,0.18)]">
          <div className="pointer-events-none absolute -top-10 -end-10 h-28 w-28 rounded-full bg-indigo-500/20 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity" />
          <CardContent className="relative p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{isAr ? "نقاط الخبرة والمستوى" : "XP & Rank"}</p>
              <p className="text-2xl font-bold mt-1 text-white tabular-nums">{(dash?.totalXp ?? 0).toLocaleString()} XP</p>
              <p className="text-xs text-indigo-300 mt-0.5">{dash?.level || "Beginner"}</p>
            </div>
            <div className="h-11 w-11 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center shrink-0">
              <Sparkles className="h-5 w-5 text-indigo-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-slate-900/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/45 hover:shadow-[0_12px_36px_rgba(16,185,129,0.16)]">
          <div className="pointer-events-none absolute -top-10 -end-10 h-28 w-28 rounded-full bg-emerald-500/20 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity" />
          <CardContent className="relative p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{isAr ? "الوحدات المنجزة" : "Completed Units"}</p>
              <p className="text-2xl font-bold mt-1 text-white tabular-nums">
                {dash?.completedUnitsCount ?? 0} / {dash?.totalUnitsCount ?? 0}
              </p>
            </div>
            <div className="h-11 w-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <BookOpen className="h-5 w-5 text-emerald-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-2xl border border-orange-500/25 bg-slate-900/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-400/45 hover:shadow-[0_12px_36px_rgba(249,115,22,0.16)]">
          <div className="pointer-events-none absolute -top-10 -end-10 h-28 w-28 rounded-full bg-orange-500/20 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity" />
          <CardContent className="relative p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{isAr ? "سلسلة التعلّم" : "Study Streak"}</p>
              <p className="text-2xl font-bold mt-1 text-white tabular-nums">
                {dash?.currentStreak ?? 0} {isAr ? "يوم" : "days"}
              </p>
              <p className="text-xs text-orange-300/80 mt-0.5">
                {isAr ? `الأطول: ${dash?.longestStreak ?? 0}` : `Best: ${dash?.longestStreak ?? 0}`}
              </p>
            </div>
            <div className="h-11 w-11 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center shrink-0">
              <Flame className="h-5 w-5 text-orange-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real Track Proficiency Bars & Earned Badges */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="rounded-3xl border-white/10 bg-slate-900/60 backdrop-blur-md shadow-xl">
          <CardHeader>
            <CardTitle className="text-lg">
              {isAr ? "التقدم الفعلي عبر المسارات" : "Curriculum Path Proficiency"}
            </CardTitle>
            <CardDescription>
              {isAr ? "نسب الإتقان المحسوبة مباشرة من الوحدات المكتملة." : "Live mastery percentages computed from persisted unit completions."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {(dash?.pathSummaries || []).map((p) => (
              <div key={p.id} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-200">{pickLocalized(p.title, lang)}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {p.completedUnits}/{p.totalUnits} ({Math.round(p.progressPercent)}%)
                  </span>
                </div>
                <Progress value={p.progressPercent} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-white/10 bg-slate-900/60 backdrop-blur-md shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-400" />
                {isAr ? "الأوسمة المكتسبة" : "Unlocked Achievements"}
              </CardTitle>
              <Button asChild variant="ghost" size="sm" className="text-indigo-300 hover:text-indigo-200">
                <Link href="/achievements">{isAr ? "عرض الكل" : "View All"}</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {achievements.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-black/25 p-5 text-sm text-muted-foreground">
                {isAr ? "لم تكتسب أوسمة بعد: أكمل وحداتك الأولى لفتح الإنجازات!" : "No badges earned yet. Complete your first learning unit to earn your first badge!"}
              </div>
            ) : (
              <div className="space-y-3">
                {achievements.map((a) => (
                  <Link
                    key={a.id}
                    href="/achievements"
                    className="flex items-center justify-between rounded-2xl border border-amber-500/20 bg-amber-950/15 hover:bg-amber-950/25 hover:border-amber-400/35 p-3.5 transition-all"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{isAr ? a.titleAr : a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.category}</p>
                    </div>
                    <Badge variant="secondary" className="bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      +{a.xpReward} XP
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Inline Edit Profile & Email Modal */}
      <Modal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        title={isAr ? "تعديل بيانات الحساب والبريد" : "Edit Profile & Email"}
        description={
          isAr
            ? "يتم تحديث الاسم الظاهر في الترحيب بالداشبورد والبريد الإلكتروني مباشرة عبر المنصة."
            : "Your Display Name and Email sync immediately across Welcome back, Sidebar, and Account."
        }
        className="max-w-2xl"
      >
        <form onSubmit={handleSaveProfile} className="space-y-4" dir={isAr ? "rtl" : "ltr"}>
          {editFeedback && (
            <div
              className={`flex items-center gap-2 rounded-xl border p-3 text-xs ${
                editFeedback.type === "ok"
                  ? "border-emerald-500/40 bg-emerald-950/25 text-emerald-200"
                  : "border-rose-500/40 bg-rose-950/25 text-rose-200"
              }`}
            >
              {editFeedback.type === "ok" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{editFeedback.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">{isAr ? "الاسم الأول *" : "First Name *"}</label>
              <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">{isAr ? "اسم العائلة *" : "Last Name *"}</label>
              <Input value={lastName} onChange={(e) => setLastName(e.target.value)} required />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">{isAr ? "الاسم الظاهر (Display Name)" : "Display Name"}</label>
              <Input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={isAr ? "يظهر في Welcome back" : "Shown in Dashboard greeting"}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-zinc-400" />
                {isAr ? "البريد الإلكتروني" : "Email Address"}
              </label>
              <Input type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>

          <CountryCityFields
            country={country}
            city={city}
            timezone={timezone}
            onCountryChange={setCountry}
            onCityChange={setCity}
            onTimezoneChange={setTimezone}
            isAr={isAr}
          />

          <div className="space-y-1.5">
            <label className="text-sm font-medium">{isAr ? "الموقع الإلكتروني" : "Website"}</label>
            <Input dir="ltr" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://github.com/username" />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium">{isAr ? "نبذة تعريفية" : "Bio"}</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setEditOpen(false)}>
              {isAr ? "إلغاء" : "Cancel"}
            </Button>
            <Button type="submit" disabled={savingEdit} className="bg-indigo-600 hover:bg-indigo-500 text-white">
              {savingEdit && <Loader2 className="h-4 w-4 me-2 animate-spin" />}
              {isAr ? "حفظ التعديلات" : "Save Changes"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
