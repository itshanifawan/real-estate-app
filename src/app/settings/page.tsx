"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  Bell,
  ShieldCheck,
  SlidersHorizontal,
  Save,
  CheckCircle2,
  RotateCcw,
  AlertTriangle,
  Mail,
  Phone,
  MapPin,
  Percent,
  Lock,
} from "lucide-react";
import { Shell } from "@/components/layout/Shell";

type Settings = {
  agencyName: string;
  supportEmail: string;
  contactNumber: string;
  commissionRate: string;
  officeAddress: string;
  currency: string;
  timezone: string;
  defaultListingStatus: string;
  defaultListingType: string;
};

type Notifications = {
  newLead: boolean;
  listingStatus: boolean;
  offerReceived: boolean;
  dealClosed: boolean;
  weeklyReport: boolean;
};

const DEFAULT_SETTINGS: Settings = {
  agencyName: "Hanif Estates",
  supportEmail: "",
  contactNumber: "",
  commissionRate: "2.0",
  officeAddress: "",
  currency: "PKR",
  timezone: "Asia/Karachi",
  defaultListingStatus: "draft",
  defaultListingType: "House",
};

const NOTIFICATION_DEFAULTS: Notifications = {
  newLead: true,
  listingStatus: true,
  offerReceived: true,
  dealClosed: true,
  weeklyReport: false,
};

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  icon?: React.ElementType;
}) {
  return (
    <label className="block">
      <span className="text-[12.5px] font-medium text-ink-700">{label}</span>

      <div className="relative mt-1.5">
        {Icon && (
          <Icon
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
          />
        )}

        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`focus-ring w-full rounded-key border border-ink-900/10 bg-canvas py-2.5 text-[13.5px] text-ink-900 outline-none transition focus:border-gold focus:bg-surface focus:ring-1 focus:ring-gold/30 ${
            Icon ? "pl-9 pr-3" : "px-3"
          }`}
        />
      </div>
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block">
      <span className="text-[12.5px] font-medium text-ink-700">{label}</span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="focus-ring mt-1.5 w-full rounded-key border border-ink-900/10 bg-canvas px-3 py-2.5 text-[13.5px] text-ink-900 outline-none transition focus:border-gold focus:bg-surface focus:ring-1 focus:ring-gold/30"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function SectionHeader({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-key bg-gold/10 text-gold-dark">
        <Icon size={17} />
      </div>

      <div>
        <p className="font-display text-[15px] font-semibold text-ink-900">{title}</p>
        <p className="mt-0.5 text-[12.5px] text-ink-400">{description}</p>
      </div>
    </div>
  );
}

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
        checked ? "bg-gold" : "bg-ink-900/15"
      }`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
          checked ? "translate-x-4" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [savedSettings, setSavedSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [notifications, setNotifications] = useState<Notifications>(NOTIFICATION_DEFAULTS);
  const [savedNotifications, setSavedNotifications] = useState<Notifications>(NOTIFICATION_DEFAULTS);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const hasChanges =
    JSON.stringify(settings) !== JSON.stringify(savedSettings) ||
    JSON.stringify(notifications) !== JSON.stringify(savedNotifications);

  // Load current settings from Atlas on mount
  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch("/api/settings");
        const data = await res.json();
        if (data.settings) {
          const {
            agencyName,
            supportEmail,
            contactNumber,
            commissionRate,
            officeAddress,
            currency,
            timezone,
            defaultListingStatus,
            defaultListingType,
            notifications: fetchedNotifications,
          } = data.settings;

          const loaded: Settings = {
            agencyName: agencyName ?? DEFAULT_SETTINGS.agencyName,
            supportEmail: supportEmail ?? "",
            contactNumber: contactNumber ?? "",
            commissionRate: commissionRate ?? DEFAULT_SETTINGS.commissionRate,
            officeAddress: officeAddress ?? "",
            currency: currency ?? DEFAULT_SETTINGS.currency,
            timezone: timezone ?? DEFAULT_SETTINGS.timezone,
            defaultListingStatus: defaultListingStatus ?? DEFAULT_SETTINGS.defaultListingStatus,
            defaultListingType: defaultListingType ?? DEFAULT_SETTINGS.defaultListingType,
          };
          const loadedNotifs: Notifications = {
            ...NOTIFICATION_DEFAULTS,
            ...(fetchedNotifications || {}),
          };

          setSettings(loaded);
          setSavedSettings(loaded);
          setNotifications(loadedNotifs);
          setSavedNotifications(loadedNotifs);
        }
      } catch (error) {
        console.error("Failed to load settings:", error);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  useEffect(() => {
    if (!hasChanges) {
      setSaved(false);
    }
  }, [hasChanges]);

  function updateSetting<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  function resetChanges() {
    setSettings(savedSettings);
    setNotifications(savedNotifications);
    setSaved(false);
  }

  async function handleSave() {
    setSaving(true);
    setSaved(false);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...settings, notifications }),
      });

      const data = await res.json();

      if (res.ok && data.settings) {
        setSavedSettings(settings);
        setSavedNotifications(notifications);
        setSaved(true);
      } else {
        alert(data?.error || "Unable to save settings.");
      }
    } catch (error) {
      console.error("Failed to save settings:", error);
      alert("Something went wrong while saving.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <Shell title="Settings" subtitle="Manage your agency profile, preferences and notifications">
        <div className="rounded-key border border-ink-900/[0.06] bg-surface py-16 text-center shadow-card">
          <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-gold/20 border-t-gold" />
          <p className="text-[13px] text-ink-400">Loading settings...</p>
        </div>
      </Shell>
    );
  }

  return (
    <Shell title="Settings" subtitle="Manage your agency profile, preferences and notifications">
      <div className="space-y-5">
        {/* Agency Profile */}
        <section className="rounded-key border border-ink-900/[0.06] bg-surface p-5 shadow-card">
          <SectionHeader
            icon={Building2}
            title="Agency profile"
            description="Business information used throughout your CRM."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Agency name"
              value={settings.agencyName}
              onChange={(value) => updateSetting("agencyName", value)}
              icon={Building2}
              placeholder="Your agency name"
            />

            <Field
              label="Support email"
              type="email"
              value={settings.supportEmail}
              onChange={(value) => updateSetting("supportEmail", value)}
              icon={Mail}
              placeholder="support@example.com"
            />

            <Field
              label="Contact number"
              value={settings.contactNumber}
              onChange={(value) => updateSetting("contactNumber", value)}
              icon={Phone}
              placeholder="+92..."
            />

            <Field
              label="Commission rate (%)"
              type="number"
              value={settings.commissionRate}
              onChange={(value) => updateSetting("commissionRate", value)}
              icon={Percent}
              placeholder="2.0"
            />

            <div className="sm:col-span-2">
              <Field
                label="Office address"
                value={settings.officeAddress}
                onChange={(value) => updateSetting("officeAddress", value)}
                icon={MapPin}
                placeholder="Office address"
              />
            </div>
          </div>
        </section>

        {/* Business Preferences */}
        <section className="rounded-key border border-ink-900/[0.06] bg-surface p-5 shadow-card">
          <SectionHeader
            icon={SlidersHorizontal}
            title="Business preferences"
            description="Configure defaults used when creating new records."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField
              label="Currency"
              value={settings.currency}
              onChange={(value) => updateSetting("currency", value)}
              options={[
                { value: "PKR", label: "PKR — Pakistani Rupee" },
                { value: "USD", label: "USD — US Dollar" },
                { value: "AED", label: "AED — UAE Dirham" },
                { value: "GBP", label: "GBP — British Pound" },
              ]}
            />

            <SelectField
              label="Timezone"
              value={settings.timezone}
              onChange={(value) => updateSetting("timezone", value)}
              options={[
                { value: "Asia/Karachi", label: "Pakistan — Asia/Karachi" },
                { value: "Asia/Dubai", label: "UAE — Asia/Dubai" },
                { value: "Asia/Riyadh", label: "Saudi Arabia — Asia/Riyadh" },
                { value: "UTC", label: "UTC" },
              ]}
            />

            <SelectField
              label="Default listing status"
              value={settings.defaultListingStatus}
              onChange={(value) => updateSetting("defaultListingStatus", value)}
              options={[
                { value: "draft", label: "Draft" },
                { value: "active", label: "Active" },
                { value: "pending", label: "Pending" },
              ]}
            />

            <SelectField
              label="Default property type"
              value={settings.defaultListingType}
              onChange={(value) => updateSetting("defaultListingType", value)}
              options={[
                { value: "House", label: "House" },
                { value: "Apartment", label: "Apartment" },
                { value: "Villa", label: "Villa" },
                { value: "Plot", label: "Plot" },
                { value: "Commercial", label: "Commercial" },
              ]}
            />
          </div>
        </section>

        {/* Notifications */}
        <section className="rounded-key border border-ink-900/[0.06] bg-surface p-5 shadow-card">
          <SectionHeader
            icon={Bell}
            title="Notifications"
            description="Choose which CRM events should trigger alerts."
          />

          <div className="divide-y divide-ink-900/[0.05]">
            {(
              [
                {
                  key: "newLead" as const,
                  title: "New lead assigned",
                  description: "Notify when a new lead is assigned to an agent.",
                },
                {
                  key: "listingStatus" as const,
                  title: "Listing status change",
                  description: "Notify when a property moves between statuses.",
                },
                {
                  key: "offerReceived" as const,
                  title: "Offer received",
                  description: "Notify agents when a buyer submits an offer.",
                },
                {
                  key: "dealClosed" as const,
                  title: "Deal closed",
                  description: "Notify the team when a transaction is completed.",
                },
                {
                  key: "weeklyReport" as const,
                  title: "Weekly performance report",
                  description: "Receive a weekly summary of leads, listings and revenue.",
                },
              ] as const
            ).map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-ink-900">{item.title}</p>
                  <p className="mt-0.5 text-[11.5px] text-ink-400">{item.description}</p>
                </div>

                <Toggle
                  checked={notifications[item.key]}
                  onChange={(checked) =>
                    setNotifications((prev) => ({ ...prev, [item.key]: checked }))
                  }
                />
              </div>
            ))}
          </div>
        </section>

        {/* Security */}
        <section className="rounded-key border border-ink-900/[0.06] bg-surface p-5 shadow-card">
          <SectionHeader
            icon={ShieldCheck}
            title="Security"
            description="Manage account security and access controls."
          />

          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-key border border-ink-900/[0.06] p-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/10">
                  <Lock size={15} className="text-gold-dark" />
                </div>

                <div>
                  <p className="text-[13px] font-medium text-ink-900">Account password</p>
                  <p className="text-[11.5px] text-ink-400">
                    Change your account password regularly.
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="focus-ring rounded-key border border-ink-900/10 px-3 py-1.5 text-[12px] font-medium text-ink-700 hover:bg-ink-900/[0.03]"
              >
                Change
              </button>
            </div>

            <div className="flex items-center justify-between rounded-key border border-ink-900/[0.06] p-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/10">
                  <ShieldCheck size={15} className="text-gold-dark" />
                </div>

                <div>
                  <p className="text-[13px] font-medium text-ink-900">
                    Two-factor authentication
                  </p>
                  <p className="text-[11.5px] text-ink-400">
                    Add another layer of protection to your account.
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-ink-900/[0.05] px-2.5 py-1 text-[10.5px] font-medium text-ink-500">
                Not configured
              </span>
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="rounded-key border border-signal-red/20 bg-signal-redBg/30 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-key bg-signal-red/10 text-signal-red">
              <AlertTriangle size={17} />
            </div>

            <div className="flex-1">
              <p className="font-display text-[15px] font-semibold text-ink-900">Danger zone</p>

              <p className="mt-0.5 text-[12.5px] text-ink-500">
                Destructive actions can permanently affect your CRM data.
              </p>

              <button
                type="button"
                className="focus-ring mt-3 rounded-key border border-signal-red/30 px-3 py-1.5 text-[12px] font-medium text-signal-red hover:bg-signal-red/5"
              >
                Export agency data
              </button>
            </div>
          </div>
        </section>

        {/* Bottom Save Bar */}
        <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-key border border-gold/20 bg-surface/95 p-3 shadow-pop backdrop-blur">
          <div className="flex items-center gap-2">
            {saved ? (
              <>
                <CheckCircle2 size={16} className="text-signal-green" />
                <span className="text-[12.5px] font-medium text-signal-green">
                  Changes saved successfully
                </span>
              </>
            ) : hasChanges ? (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                <span className="text-[12.5px] text-ink-500">You have unsaved changes</span>
              </>
            ) : (
              <span className="text-[12.5px] text-ink-400">All settings are up to date</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {hasChanges && (
              <button
                type="button"
                onClick={resetChanges}
                className="focus-ring flex items-center gap-1.5 rounded-key border border-ink-900/10 px-3.5 py-2 text-[12.5px] font-medium text-ink-700 hover:bg-ink-900/[0.03]"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            )}

            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !hasChanges}
              className="focus-ring flex items-center gap-1.5 rounded-key bg-gradient-to-r from-gold-dark via-gold to-gold-light px-4 py-2 text-[12.5px] font-semibold text-ink-900 shadow-gold hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={14} />
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </div>
      </div>
    </Shell>
  );
}
