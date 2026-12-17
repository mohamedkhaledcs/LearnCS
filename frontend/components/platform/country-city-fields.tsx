"use client";

import React, { useMemo, useState } from "react";
import { Country, City } from "country-state-city";
import { Input } from "@/components/ui/input";

interface CountryCityFieldsProps {
  country: string;
  city: string;
  timezone: string;
  onCountryChange: (val: string) => void;
  onCityChange: (val: string) => void;
  onTimezoneChange: (val: string) => void;
  isAr: boolean;
}

/**
 * Shared cascading Country -> City -> Timezone selector backed by country-state-city.
 */
export function CountryCityFields({
  country,
  city,
  timezone,
  onCountryChange,
  onCityChange,
  onTimezoneChange,
  isAr
}: CountryCityFieldsProps) {
  const [customCityMode, setCustomCityMode] = useState(false);

  const allCountries = useMemo(() => Country.getAllCountries(), []);

  const selectedCountryObj = useMemo(() => {
    const cTrim = country.trim().toLowerCase();
    if (!cTrim) return null;
    return (
      allCountries.find(
        (c) => c.name.toLowerCase() === cTrim || c.isoCode.toLowerCase() === cTrim
      ) || null
    );
  }, [allCountries, country]);

  const availableCities = useMemo(() => {
    if (!selectedCountryObj) return [];
    const list = City.getCitiesOfCountry(selectedCountryObj.isoCode) || [];
    const seen = new Set<string>();
    const unique: string[] = [];
    for (const item of list) {
      if (!seen.has(item.name)) {
        seen.add(item.name);
        unique.push(item.name);
      }
    }
    return unique.sort((a, b) => a.localeCompare(b));
  }, [selectedCountryObj]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="space-y-1.5">
        <label className="text-sm font-medium">{isAr ? "الدولة" : "Country"}</label>
        <select
          name="country"
          value={selectedCountryObj?.name || country || ""}
          onChange={(e) => {
            const nextCountryName = e.target.value;
            onCountryChange(nextCountryName);
            onCityChange("");
            setCustomCityMode(false);
            const match = allCountries.find((c) => c.name === nextCountryName);
            const firstTz = match?.timezones?.[0]?.zoneName;
            if (firstTz) onTimezoneChange(firstTz);
          }}
          className="flex h-9 w-full rounded-md border border-input bg-zinc-900 px-3 py-1 text-sm text-white shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option value="">{isAr ? "اختر الدولة..." : "Select country..."}</option>
          {country && !selectedCountryObj && (
            <option value={country}>{country}</option>
          )}
          {allCountries.map((c) => (
            <option key={c.isoCode} value={c.name}>
              {c.flag ? `${c.flag} ` : ""}
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label className="text-sm font-medium">{isAr ? "المدينة" : "City"}</label>
          {selectedCountryObj && availableCities.length > 0 && (
            <button
              type="button"
              onClick={() => setCustomCityMode((m) => !m)}
              className="text-[11px] text-indigo-400 hover:text-indigo-300"
            >
              {customCityMode
                ? isAr
                  ? "اختر من القائمة"
                  : "Pick from list"
                : isAr
                  ? "كتابة يدوية"
                  : "Type manually"}
            </button>
          )}
        </div>
        {selectedCountryObj && availableCities.length > 0 && !customCityMode ? (
          <select
            name="city"
            value={availableCities.includes(city) ? city : city || ""}
            onChange={(e) => onCityChange(e.target.value)}
            className="flex h-9 w-full rounded-md border border-input bg-zinc-900 px-3 py-1 text-sm text-white shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <option value="">
              {isAr
                ? `اختر مدينة في ${selectedCountryObj.name}...`
                : `Select city in ${selectedCountryObj.name}...`}
            </option>
            {city && !availableCities.includes(city) && (
              <option value={city}>{city}</option>
            )}
            {availableCities.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
        ) : (
          <Input
            name="city"
            value={city}
            onChange={(e) => onCityChange(e.target.value)}
            disabled={!country && !city}
            placeholder={
              !country
                ? isAr
                  ? "اختر الدولة أولاً"
                  : "Select a country first"
                : isAr
                  ? "أدخل اسم المدينة"
                  : "Enter city name"
            }
          />
        )}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium">{isAr ? "المنطقة الزمنية" : "Timezone"}</label>
        <Input
          name="timezone"
          dir="ltr"
          value={timezone}
          onChange={(e) => onTimezoneChange(e.target.value)}
          placeholder="Africa/Cairo"
        />
      </div>
    </div>
  );
}
