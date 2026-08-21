"use client";

import { useEffect, useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { Modal, FormField, inputClass, primaryButtonClass } from "@/components/ui/Modal";
import { Phone, Mail, Plus, Trash2, UserRound, Building2 } from "lucide-react";

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  interestedIn: string;
  stage: "New" | "Contacted" | "Tour Scheduled" | "Offer Made" | "Closed";
  source: "Website" | "Referral" | "Zameen" | "Facebook" | "Walk-in";
  agent: string;
  updatedAt: string;
}

const STAGES = [
  "New",
  "Contacted",
  "Tour Scheduled",
  "Offer Made",
  "Closed",
] as const;

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  interestedIn: "",
  stage: "New",
  source: "Website",
  agent: "",
};

const STAGE_STYLES: Record<string, string> = {
  New: "bg-gold/15 text-gold-dark",
  Contacted: "bg-signal-amberBg text-signal-amber",
  "Tour Scheduled": "bg-signal-amberBg text-signal-amber",
  "Offer Made": "bg-signal-greenBg text-signal-green",
  Closed: "bg-ink-900/[0.06] text-ink-400",
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  async function loadLeads() {
    setLoading(true);

    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      setLeads(data.leads || []);
    } catch (error) {
      console.error("Failed to load leads:", error);
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLeads();
  }, []);

  async function handleStageChange(id: string, stage: string) {
    const previousLeads = leads;

    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id
          ? { ...lead, stage: stage as Lead["stage"] }
          : lead
      )
    );

    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ stage }),
      });

      if (!res.ok) {
        setLeads(previousLeads);
      }
    } catch (error) {
      console.error("Failed to update lead stage:", error);
      setLeads(previousLeads);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this lead? This cannot be undone.")) return;

    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setLeads((prev) => prev.filter((lead) => lead.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete lead:", error);
    }
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setLeads((prev) => [data.lead, ...prev]);
        setForm(emptyForm);
        setShowAdd(false);
      }
    } catch (error) {
      console.error("Failed to add lead:", error);
    } finally {
      setSaving(false);
    }
  }

  const totalLeads = leads.length;
  const openLeads = leads.filter((lead) => lead.stage !== "Closed").length;
  const closedLeads = leads.filter((lead) => lead.stage === "Closed").length;

  return (
    <Shell
      title="Lead Pipeline"
      subtitle={`${totalLeads} prospects managed by Hanif Real Estates`}
    >
      {/* Pipeline Summary */}
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-center gap-2 text-ink-400">
            <UsersIcon />
            <span className="text-[12px] font-medium">Total Prospects</span>
          </div>
          <p className="mt-2 font-display text-[23px] font-semibold text-ink-900">
            {totalLeads}
          </p>
        </div>

        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-center gap-2 text-gold-dark">
            <Building2 size={15} />
            <span className="text-[12px] font-medium">Active Pipeline</span>
          </div>
          <p className="mt-2 font-display text-[23px] font-semibold text-ink-900">
            {openLeads}
          </p>
        </div>

        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-center gap-2 text-signal-green">
            <UserRound size={15} />
            <span className="text-[12px] font-medium">Closed Leads</span>
          </div>
          <p className="mt-2 font-display text-[23px] font-semibold text-ink-900">
            {closedLeads}
          </p>
        </div>
      </div>

      {/* Header Actions */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-[15px] font-semibold text-ink-900">
            Sales Pipeline
          </p>
          <p className="mt-0.5 text-[12px] text-ink-400">
            Track prospects from first contact to closing
          </p>
        </div>

        <button
          onClick={() => setShowAdd(true)}
          className="focus-ring flex shrink-0 items-center gap-1.5 rounded-key bg-gradient-to-r from-gold-dark via-gold to-gold-light px-3.5 py-2 text-[13px] font-semibold text-ink-900 shadow-gold transition hover:opacity-90"
        >
          <Plus size={14} />
          Add Lead
        </button>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="rounded-key border border-ink-900/[0.06] bg-surface py-14 text-center shadow-card">
          <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-gold/20 border-t-gold" />
          <p className="text-[13px] text-ink-400">
            Loading Hanif Real Estates pipeline...
          </p>
        </div>
      ) : (
        /* Pipeline */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((stage) => {
            const stageLeads = leads.filter(
              (lead) => lead.stage === stage
            );

            return (
              <div
                key={stage}
                className="rounded-key border border-ink-900/[0.06] bg-surface/60 p-3"
              >
                {/* Column Header */}
                <div className="mb-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        stage === "New"
                          ? "bg-gold"
                          : stage === "Contacted"
                            ? "bg-signal-amber"
                            : stage === "Tour Scheduled"
                              ? "bg-signal-amber"
                              : stage === "Offer Made"
                                ? "bg-signal-green"
                                : "bg-ink-400"
                      }`}
                    />

                    <p className="text-[12.5px] font-semibold text-ink-700">
                      {stage}
                    </p>
                  </div>

                  <span className="rounded-full bg-ink-900/[0.06] px-2 py-0.5 text-[11px] font-medium text-ink-400">
                    {stageLeads.length}
                  </span>
                </div>

                {/* Lead Cards */}
                <div className="space-y-2.5">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="rounded-key border border-ink-900/[0.06] bg-surface p-3 shadow-card transition-shadow hover:shadow-pop"
                    >
                      <div className="flex items-start justify-between gap-1">
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-medium text-ink-900">
                            {lead.name}
                          </p>

                          <div className="mt-1">
                            <span
                              className={`inline-flex rounded-full px-2 py-0.5 text-[10.5px] font-medium ${STAGE_STYLES[lead.stage]}`}
                            >
                              {lead.stage}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDelete(lead.id)}
                          aria-label={`Delete ${lead.name}`}
                          className="focus-ring shrink-0 rounded p-1 text-ink-400 transition hover:bg-signal-redBg hover:text-signal-red"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>

                      <p className="mt-2 truncate text-[12px] text-ink-400">
                        {lead.interestedIn}
                      </p>

                      {/* Lead Source */}
                      <div className="mt-2.5 flex items-center gap-2 text-[11.5px] text-ink-400">
                        <span className="rounded-full bg-ink-900/[0.05] px-2 py-0.5">
                          {lead.source}
                        </span>
                      </div>

                      {/* Stage */}
                      <select
                        value={lead.stage}
                        onChange={(e) =>
                          handleStageChange(lead.id, e.target.value)
                        }
                        className="focus-ring mt-2 w-full rounded-key border border-ink-900/[0.08] bg-canvas px-2 py-1 text-[11.5px] text-ink-700 focus:border-gold"
                      >
                        {STAGES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>

                      {/* Agent + Contact */}
                      <div className="mt-3 flex items-center justify-between border-t border-ink-900/[0.05] pt-2.5">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <UserRound
                            size={12}
                            className="shrink-0 text-ink-400"
                          />
                          <p className="truncate text-[11.5px] text-ink-400">
                            {lead.agent}
                          </p>
                        </div>

                        <div className="flex items-center gap-1">
                          <a
                            href={`tel:${lead.phone}`}
                            aria-label={`Call ${lead.name}`}
                            className="focus-ring rounded p-1 text-ink-400 hover:bg-ink-900/[0.06] hover:text-ink-900"
                          >
                            <Phone size={13} />
                          </a>

                          <a
                            href={`mailto:${lead.email}`}
                            aria-label={`Email ${lead.name}`}
                            className="focus-ring rounded p-1 text-ink-400 hover:bg-ink-900/[0.06] hover:text-ink-900"
                          >
                            <Mail size={13} />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}

                  {stageLeads.length === 0 && (
                    <div className="rounded-key border border-dashed border-ink-900/[0.08] px-1 py-7 text-center">
                      <p className="text-[11.5px] text-ink-400">
                        No prospects here yet
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Lead Modal */}
      {showAdd && (
        <Modal
          title="Add New Lead"
          onClose={() => setShowAdd(false)}
        >
          <form onSubmit={handleAdd} className="space-y-3">
            <div className="rounded-key border border-gold/15 bg-gold/[0.06] px-3 py-2.5">
              <p className="text-[11.5px] font-medium text-ink-700">
                Hanif Real Estates
              </p>
              <p className="mt-0.5 text-[11px] text-ink-400">
                Add a new property buyer or seller prospect to your pipeline.
              </p>
            </div>

            <FormField label="Name">
              <input
                className={inputClass}
                required
                placeholder="Client full name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Email">
                <input
                  type="email"
                  className={inputClass}
                  required
                  placeholder="client@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </FormField>

              <FormField label="Phone">
                <input
                  className={inputClass}
                  required
                  placeholder="+92..."
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                />
              </FormField>
            </div>

            <FormField label="Interested In">
              <input
                className={inputClass}
                required
                placeholder="e.g. 3-bed apartment in DHA"
                value={form.interestedIn}
                onChange={(e) =>
                  setForm({
                    ...form,
                    interestedIn: e.target.value,
                  })
                }
              />
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Pipeline Stage">
                <select
                  className={inputClass}
                  value={form.stage}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      stage: e.target.value,
                    })
                  }
                >
                  {STAGES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Lead Source">
                <select
                  className={inputClass}
                  value={form.source}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      source: e.target.value,
                    })
                  }
                >
                  <option>Website</option>
                  <option>Referral</option>
                  <option>Zameen</option>
                  <option>Facebook</option>
                  <option>Walk-in</option>
                </select>
              </FormField>
            </div>

            <FormField label="Assigned Agent">
              <input
                className={inputClass}
                required
                placeholder="e.g. Muhammad Hanif"
                value={form.agent}
                onChange={(e) =>
                  setForm({
                    ...form,
                    agent: e.target.value,
                  })
                }
              />
            </FormField>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="focus-ring rounded-key border border-ink-900/10 px-4 py-2 text-[13px] font-medium text-ink-700 hover:bg-ink-900/[0.03]"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className={primaryButtonClass}
              >
                {saving ? "Saving..." : "Add Lead"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </Shell>
  );
}

function UsersIcon() {
  return <UserRound size={15} />;
}
