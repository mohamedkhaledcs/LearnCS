"use client";

import React, { useEffect, useState } from "react";
import { CountryCityFields } from "@/components/platform/country-city-fields";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/i18n-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  User,
  Globe,
  Shield,
  Settings2,
  Mail
} from "lucide-react";

interface UserProfileDto {
  userId: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  displayName?: string | null;
  bio?: string | null;
  country?: string | null;
  city?: string | null;
  timezone?: string | null;
  website?: string | null;
}

interface UserSettingsDto {
  userId: string;
  language: string;
  theme: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  marketingEmails: boolean;
}

function extractApiError(err: any, fallback: string): string {
  return getApiErrorMessage(err, fallback);
}

export default function SettingsPage() {
  const { language: lang, setLanguage: setLang } = useI18n();
  const { refreshUser } = useAuth();
  const isAr = lang === "ar";

  // Profile fields matching backend UpdateProfileRequest exactly
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [timezone, setTimezone] = useState("");
  const [website, setWebsite] = useState("");

  // Settings fields matching backend UpdateSettingsRequest exactly
  const [selectedLanguage, setSelectedLanguage] = useState<"en" | "ar">(lang);
  const [theme, setTheme] = useState<"dark" | "system" | "light">("dark");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  // Password change
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [savingPass, setSavingPass] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [profRes, settRes] = await Promise.all([
          apiClient.get<UserProfileDto>("/api/users/me/profile"),
          apiClient.get<UserSettingsDto>("/api/users/me/settings")
        ]);
        if (!active) return;

        const p = profRes.data;
        setFirstName(p.firstName || "");
        setLastName(p.lastName || "");
        setDisplayName(p.displayName || "");
        setEmail(p.email || "");
        setBio(p.bio || "");
        setCountry(p.country || "");
        setCity(p.city || "");
        setTimezone(p.timezone || "");
        setWebsite(p.website || "");

        const s = settRes.data;
        const srvLang = (s?.language || "").toLowerCase();
        if (srvLang === "ar" || srvLang === "en") {
          setSelectedLanguage(srvLang);
          setLang(srvLang);
        }
        const srvTheme = (s?.theme || "dark").toLowerCase();
        if (srvTheme === "dark" || srvTheme === "light" || srvTheme === "system") {
          setTheme(srvTheme);
        }
        setEmailNotifications(Boolean(s?.emailNotifications ?? true));
        setPushNotifications(Boolean(s?.pushNotifications ?? true));
        setMarketingEmails(Boolean(s?.marketingEmails ?? false));
      } catch (err: any) {
        if (active) {
          setStatusMsg({
            type: "error",
            text: extractApiError(err, isAr ? "تعذر تحميل إعدادات الحساب." : "Could not load account settings.")
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
    // Intentionally load once on mount so switching language never resets unsaved edits
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingProfile) return;

    if (!firstName.trim() || !lastName.trim()) {
      setStatusMsg({
        type: "error",
        text: isAr
          ? "الاسم الأول واسم العائلة مطلوبان لحفظ الملف الشخصي."
          : "First name and last name are both required."
      });
      return;
    }

    setSavingProfile(true);
    setStatusMsg(null);
    try {
      const res = await apiClient.put<UserProfileDto>("/api/users/me/profile", {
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
      setFirstName(res.data.firstName);
      setLastName(res.data.lastName);
      setDisplayName(res.data.displayName || "");
      setEmail(res.data.email || "");
      setBio(res.data.bio || "");
      setCountry(res.data.country || "");
      setCity(res.data.city || "");
      setTimezone(res.data.timezone || "");
      setWebsite(res.data.website || "");
      await refreshUser();
      setStatusMsg({
        type: "success",
        text: isAr
          ? "تم حفظ بيانات الملف الشخصي والبريد الإلكتروني ومزامنتها عبر المنصة بنجاح."
          : "Profile details and email saved and synced across the platform."
      });
    } catch (err: any) {
      setStatusMsg({
        type: "error",
        text: extractApiError(err, isAr ? "تعذر حفظ الملف الشخصي." : "Failed to save profile details.")
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSavePreferences = async () => {
    if (savingPrefs) return;
    setSavingPrefs(true);
    setStatusMsg(null);
    try {
      const res = await apiClient.put<UserSettingsDto>("/api/users/me/settings", {
        language: selectedLanguage,
        theme,
        emailNotifications,
        pushNotifications,
        marketingEmails
      });
      const savedLang = res.data.language === "ar" ? "ar" : "en";
      setSelectedLanguage(savedLang);
      setLang(savedLang);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("learncs:language-sync", { detail: { language: savedLang } }));
      }
      setStatusMsg({
        type: "success",
        text:
          savedLang === "ar"
            ? "تم حفظ اللغة وتفضيلات المنصة في قاعدة البيانات بنجاح."
            : "Language and interface preferences saved to your account."
      });
    } catch (err: any) {
      setStatusMsg({
        type: "error",
        text: extractApiError(err, isAr ? "تعذر حفظ التفضيلات." : "Failed to save language preferences.")
      });
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || savingPass) return;
    setSavingPass(true);
    setStatusMsg(null);
    try {
      await apiClient.put("/api/users/me/password", { currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setStatusMsg({
        type: "success",
        text: isAr ? "تم تحديث كلمة المرور بنجاح." : "Password updated successfully."
      });
    } catch (err: any) {
      setStatusMsg({
        type: "error",
        text: extractApiError(err, isAr ? "تأكد من كلمة المرور الحالية." : "Failed to update password. Check your current password.")
      });
    } finally {
      setSavingPass(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16" dir={isAr ? "rtl" : "ltr"}>
      {/* Dark-Glass Settings Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950/60 via-neutral-950/90 to-emerald-950/25 p-6 sm:p-8 shadow-2xl">
        <div className="pointer-events-none absolute -top-20 -end-16 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
              <Settings2 className="w-3.5 h-3.5" />
              <span>{isAr ? "تخصيص الحساب والبيئة" : "Account & Environment Studio"}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              {isAr ? "إعدادات الحساب واللغة" : "Account & Platform Settings"}
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 max-w-2xl">
              {isAr
                ? "حدّث بياناتك الشخصية ولغة المنصة وتنبيهات الدراسة والأمان بسلاسة."
                : "Personalize your learner profile, interface language, study reminders, and password protection."}
            </p>
          </div>
          {displayName && (
            <div className="rounded-2xl border border-white/10 bg-black/45 px-4 py-3 shrink-0 backdrop-blur-md">
              <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                {isAr ? "الحساب النشط" : "Active Identity"}
              </p>
              <p className="text-sm font-bold text-white truncate max-w-[180px]">{displayName}</p>
            </div>
          )}
        </div>
      </div>

      {statusMsg && (
        <div
          role="status"
          data-testid="settings-status-banner"
          className={`flex items-center gap-2.5 rounded-2xl border p-4 text-sm shadow-lg ${
            statusMsg.type === "success"
              ? "border-emerald-500/40 bg-emerald-950/25 text-emerald-200"
              : "border-destructive/40 bg-destructive/10 text-destructive"
          }`}
        >
          {statusMsg.type === "success" ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Profile Form */}
      <Card className="relative overflow-hidden rounded-3xl border-white/10 bg-neutral-950/75 backdrop-blur-xl shadow-2xl hover:border-indigo-400/25 transition-colors">
        <div className="pointer-events-none absolute -top-16 -end-16 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />
        <CardHeader className="border-b border-white/5 pb-4">
          <CardTitle className="text-lg flex items-center gap-2.5 text-white">
            <span className="h-8 w-8 rounded-xl bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center">
              <User className="h-4 w-4 text-indigo-300" />
            </span>
            {isAr ? "المعلومات الشخصية" : "Profile Information"}
          </CardTitle>
          <CardDescription className="text-neutral-400">
            {isAr ? "الاسم الأول والأخير واسم العرض والنبذة التعريفية." : "Your name, display handle, location, and developer bio."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">{isAr ? "الاسم الأول *" : "First Name *"}</label>
                <Input
                  name="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder={isAr ? "أدخل الاسم الأول" : "First name"}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">{isAr ? "اسم العائلة *" : "Last Name *"}</label>
                <Input
                  name="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder={isAr ? "أدخل اسم العائلة" : "Last name"}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">{isAr ? "الاسم الظاهر (Display Name)" : "Display Name"}</label>
                <Input
                  name="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={isAr ? "يظهر في الترحيب بالداشبورد" : "Shown in Dashboard welcome greeting"}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-zinc-400" />
                  {isAr ? "البريد الإلكتروني" : "Email Address"}
                </label>
                <Input
                  type="email"
                  name="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">{isAr ? "الموقع الإلكتروني" : "Website"}</label>
              <Input
                name="website"
                dir="ltr"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://github.com/username"
              />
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
              <label className="text-sm font-medium">{isAr ? "نبذة تعريفية" : "Bio"}</label>
              <textarea
                name="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                placeholder={isAr ? "اهتماماتك البرمجية..." : "Your learning goals and interests..."}
              />
            </div>

            <Button type="submit" disabled={savingProfile} className="bg-indigo-600 hover:bg-indigo-700 text-white">
              {savingProfile && <Loader2 className="h-4 w-4 me-2 animate-spin" />}
              {isAr ? "حفظ المعلومات الشخصية" : "Save Profile"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Language & Preferences */}
      <Card className="relative overflow-hidden rounded-3xl border-white/10 bg-neutral-950/75 backdrop-blur-xl shadow-2xl hover:border-emerald-400/25 transition-colors">
        <div className="pointer-events-none absolute -top-16 -end-16 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />
        <CardHeader className="border-b border-white/5 pb-4">
          <CardTitle className="text-lg flex items-center gap-2.5 text-white">
            <span className="h-8 w-8 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center">
              <Globe className="h-4 w-4 text-emerald-300" />
            </span>
            {isAr ? "اللغة وتفضيلات العرض والإشعارات" : "Language, Theme & Notifications"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5 pt-6">
          <div className="space-y-2">
            <label className="text-sm font-medium block">{isAr ? "لغة المنصة" : "Platform Language"}</label>
            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                data-testid="lang-option-en"
                variant={selectedLanguage === "en" ? "default" : "outline"}
                className={selectedLanguage === "en" ? "bg-indigo-600 text-white" : ""}
                onClick={() => setSelectedLanguage("en")}
              >
                English (LTR)
              </Button>
              <Button
                type="button"
                data-testid="lang-option-ar"
                variant={selectedLanguage === "ar" ? "default" : "outline"}
                className={selectedLanguage === "ar" ? "bg-indigo-600 text-white" : ""}
                onClick={() => setSelectedLanguage("ar")}
              >
                العربية (RTL)
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium block">{isAr ? "المظهر" : "Theme Preference"}</label>
            <div className="flex flex-wrap gap-2">
              {(["dark", "system", "light"] as const).map((tOpt) => (
                <Button
                  key={tOpt}
                  type="button"
                  size="sm"
                  variant={theme === tOpt ? "default" : "outline"}
                  className={theme === tOpt ? "bg-emerald-600 text-white" : ""}
                  onClick={() => setTheme(tOpt)}
                >
                  {tOpt.charAt(0).toUpperCase() + tOpt.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="rounded border-white/20"
              />
              <span>{isAr ? "إشعارات التقدم عبر البريد الإلكتروني" : "Email progress notifications"}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={pushNotifications}
                onChange={(e) => setPushNotifications(e.target.checked)}
                className="rounded border-white/20"
              />
              <span>{isAr ? "تنبيهات المنصة الفورية" : "In-app & push study reminders"}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={marketingEmails}
                onChange={(e) => setMarketingEmails(e.target.checked)}
                className="rounded border-white/20"
              />
              <span>{isAr ? "تحديثات المسارات والمحتوى الجديد" : "Curriculum updates & new learning paths"}</span>
            </label>
          </div>

          <Button
            type="button"
            data-testid="save-preferences-btn"
            onClick={handleSavePreferences}
            disabled={savingPrefs}
            variant="outline"
          >
            {savingPrefs && <Loader2 className="h-4 w-4 me-2 animate-spin" />}
            {isAr ? "حفظ تفضيل اللغة والإعدادات" : "Save Preferences"}
          </Button>
        </CardContent>
      </Card>

      {/* Password Update */}
      <Card className="relative overflow-hidden rounded-3xl border-white/10 bg-neutral-950/75 backdrop-blur-xl shadow-2xl hover:border-amber-400/25 transition-colors">
        <div className="pointer-events-none absolute -top-16 -end-16 h-40 w-40 rounded-full bg-amber-500/10 blur-3xl" />
        <CardHeader className="border-b border-white/5 pb-4">
          <CardTitle className="text-lg flex items-center gap-2.5 text-white">
            <span className="h-8 w-8 rounded-xl bg-amber-500/15 border border-amber-400/25 flex items-center justify-center">
              <Shield className="h-4 w-4 text-amber-300" />
            </span>
            {isAr ? "تغيير كلمة المرور" : "Security & Password"}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">{isAr ? "كلمة المرور الحالية" : "Current Password"}</label>
              <Input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">{isAr ? "كلمة المرور الجديدة" : "New Password"}</label>
              <Input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>

            <Button type="submit" disabled={savingPass} variant="outline">
              {savingPass && <Loader2 className="h-4 w-4 me-2 animate-spin" />}
              {isAr ? "تحديث كلمة المرور" : "Update Password"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
