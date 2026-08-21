"use client";

import { useEffect, useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { Modal, FormField, inputClass } from "@/components/ui/Modal";
import {
  Star,
  Phone,
  Mail,
  Building2,
  Handshake,
  Plus,
  Pencil,
  Trash2,
  Users,
  UserPlus,
  TrendingUp,
} from "lucide-react";

interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  listings: number;
  dealsClosed: number;
  rating: number;
  avatar: string;
}

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  listings: "0",
  dealsClosed: "0",
  rating: "5",
  avatar: "",
};

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalMode, setModalMode] = useState<"add" | "edit" | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function loadAgents() {
    setLoading(true);

    try {
      const res = await fetch("/api/agents");
      const data = await res.json();
      setAgents(data.agents || []);
    } catch {
      setAgents([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAgents();
  }, []);

  function openAdd() {
    setForm(emptyForm);
    setEditingId(null);
    setModalMode("add");
  }

  function openEdit(agent: Agent) {
    setForm({
      name: agent.name,
      email: agent.email,
      phone: agent.phone,
      listings: String(agent.listings),
      dealsClosed: String(agent.dealsClosed),
      rating: String(agent.rating),
      avatar: agent.avatar,
    });

    setEditingId(agent.id);
    setModalMode("edit");
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Remove agent ${name}? This cannot be undone.`)) return;

    try {
      const res = await fetch(`/api/agents/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setAgents((prev) => prev.filter((a) => a.id !== id));
      }
    } catch {
      // Keep current UI state if delete request fails.
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    try {
      if (modalMode === "add") {
        const res = await fetch("/api/agents", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });

        const data = await res.json();

        if (res.ok) {
          setAgents((prev) => [data.agent, ...prev]);
          setModalMode(null);
        }
      } else if (modalMode === "edit" && editingId) {
        const res = await fetch(`/api/agents/${editingId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });

        const data = await res.json();

        if (res.ok) {
          setAgents((prev) =>
            prev.map((a) => (a.id === editingId ? data.agent : a))
          );

          setModalMode(null);
        }
      }
    } finally {
      setSaving(false);
    }
  }

  const totalListings = agents.reduce(
    (sum, agent) => sum + Number(agent.listings || 0),
    0
  );

  const totalDeals = agents.reduce(
    (sum, agent) => sum + Number(agent.dealsClosed || 0),
    0
  );

  const averageRating =
    agents.length > 0
      ? (
          agents.reduce(
            (sum, agent) => sum + Number(agent.rating || 0),
            0
          ) / agents.length
        ).toFixed(1)
      : "0.0";

  return (
    <Shell
      title="Agents"
      subtitle={`${agents.length} agents on your team`}
    >
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-[17px] font-semibold text-ink-900">
            Your Team
          </p>
          <p className="mt-1 text-[12.5px] text-ink-400">
            Manage agents, performance and contact information.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="focus-ring flex items-center justify-center gap-1.5 rounded-key bg-ink-900 px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-ink-800"
        >
          <Plus size={14} />
          Add Agent
        </button>
      </div>

      {/* Team Stats */}
      {!loading && agents.length > 0 && (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-medium text-ink-400">
                  Total Agents
                </p>
                <p className="mt-2 font-display text-[24px] font-semibold text-ink-900">
                  {agents.length}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-key bg-signal-blueBg text-signal-blue">
                <Users size={16} />
              </div>
            </div>
          </div>

          <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-medium text-ink-400">
                  Active Listings
                </p>
                <p className="mt-2 font-display text-[24px] font-semibold text-ink-900">
                  {totalListings}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-key bg-signal-greenBg text-signal-green">
                <Building2 size={16} />
              </div>
            </div>
          </div>

          <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-medium text-ink-400">
                  Deals Closed
                </p>
                <p className="mt-2 font-display text-[24px] font-semibold text-ink-900">
                  {totalDeals}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-key bg-signal-amberBg text-signal-amber">
                <Handshake size={16} />
              </div>
            </div>
          </div>

          <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-medium text-ink-400">
                  Team Rating
                </p>

                <div className="mt-2 flex items-center gap-1.5">
                  <p className="font-display text-[24px] font-semibold text-ink-900">
                    {averageRating}
                  </p>

                  <Star
                    size={14}
                    fill="currentColor"
                    className="text-signal-amber"
                  />
                </div>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-key bg-signal-amberBg text-signal-amber">
                <TrendingUp size={16} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="rounded-key border border-ink-900/[0.06] bg-surface py-16 text-center shadow-card">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-ink-900/[0.04]">
            <Users size={18} className="animate-pulse text-ink-400" />
          </div>

          <p className="text-[13px] font-medium text-ink-700">
            Loading agents...
          </p>

          <p className="mt-1 text-[12px] text-ink-400">
            Fetching your team members.
          </p>
        </div>
      ) : agents.length === 0 ? (
        /* Empty State */
        <div className="rounded-key border border-dashed border-ink-900/[0.12] bg-surface px-6 py-16 text-center shadow-card">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ink-900/[0.04] text-ink-400">
            <UserPlus size={20} />
          </div>

          <p className="mt-4 font-display text-[16px] font-semibold text-ink-900">
            No agents yet
          </p>

          <p className="mx-auto mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-ink-400">
            Add your first real estate agent to start managing your team and
            tracking performance.
          </p>

          <button
            onClick={openAdd}
            className="focus-ring mt-5 inline-flex items-center gap-1.5 rounded-key bg-ink-900 px-4 py-2.5 text-[13px] font-medium text-white hover:bg-ink-800"
          >
            <Plus size={14} />
            Add Your First Agent
          </button>
        </div>
      ) : (
        /* Agent Cards */
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="group rounded-key border border-ink-900/[0.06] bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-pop"
            >
              {/* Agent Header */}
              <div className="flex items-start justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src={agent.avatar}
                      alt={agent.name}
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-ink-900/[0.04]"
                    />

                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-surface bg-signal-green" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-display text-[15px] font-semibold text-ink-900">
                      {agent.name}
                    </p>

                    <div className="mt-1 flex items-center gap-1 text-[12px] text-signal-amber">
                      <Star size={12} fill="currentColor" />
                      <span className="font-medium">{agent.rating}</span>
                      <span className="text-ink-400">rating</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-70 transition group-hover:opacity-100">
                  <button
                    onClick={() => openEdit(agent)}
                    aria-label={`Edit ${agent.name}`}
                    className="focus-ring rounded-key p-1.5 text-ink-400 transition hover:bg-ink-900/[0.05] hover:text-ink-900"
                  >
                    <Pencil size={14} />
                  </button>

                  <button
                    onClick={() => handleDelete(agent.id, agent.name)}
                    aria-label={`Delete ${agent.name}`}
                    className="focus-ring rounded-key p-1.5 text-ink-400 transition hover:bg-signal-redBg hover:text-signal-red"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {/* Performance */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-key bg-ink-900/[0.03] p-3">
                  <div className="flex items-center gap-1.5 text-ink-400">
                    <Building2 size={13} />

                    <span className="text-[11.5px]">
                      Listings
                    </span>
                  </div>

                  <p className="mt-1 font-display text-[18px] font-semibold text-ink-900">
                    {agent.listings}
                  </p>
                </div>

                <div className="rounded-key bg-ink-900/[0.03] p-3">
                  <div className="flex items-center gap-1.5 text-ink-400">
                    <Handshake size={13} />

                    <span className="text-[11.5px]">
                      Closed
                    </span>
                  </div>

                  <p className="mt-1 font-display text-[18px] font-semibold text-ink-900">
                    {agent.dealsClosed}
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="mt-4 space-y-2 border-t border-ink-900/[0.05] pt-4">
                <p className="flex min-w-0 items-center gap-2 text-[12px] text-ink-400">
                  <Mail size={13} className="shrink-0" />

                  <span className="truncate">
                    {agent.email}
                  </span>
                </p>

                <p className="flex items-center gap-2 text-[12px] text-ink-400">
                  <Phone size={13} className="shrink-0" />

                  <span>{agent.phone}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalMode && (
        <Modal
          title={modalMode === "add" ? "Add Agent" : "Edit Agent"}
          onClose={() => setModalMode(null)}
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <FormField label="Name">
              <input
                className={inputClass}
                required
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                placeholder="e.g. Ahmed Khan"
              />
            </FormField>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField label="Email">
                <input
                  type="email"
                  className={inputClass}
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  placeholder="agent@example.com"
                />
              </FormField>

              <FormField label="Phone">
                <input
                  className={inputClass}
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value,
                    })
                  }
                  placeholder="+92 300 1234567"
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <FormField label="Listings">
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={form.listings}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      listings: e.target.value,
                    })
                  }
                />
              </FormField>

              <FormField label="Deals Closed">
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={form.dealsClosed}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      dealsClosed: e.target.value,
                    })
                  }
                />
              </FormField>

              <FormField label="Rating">
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  className={inputClass}
                  value={form.rating}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      rating: e.target.value,
                    })
                  }
                />
              </FormField>
            </div>

            <FormField label="Avatar URL (optional)">
              <input
                className={inputClass}
                value={form.avatar}
                onChange={(e) =>
                  setForm({
                    ...form,
                    avatar: e.target.value,
                  })
                }
                placeholder="https://... (leave blank to auto-generate)"
              />
            </FormField>

            <div className="flex justify-end gap-2 border-t border-ink-900/[0.06] pt-4">
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="focus-ring rounded-key border border-ink-900/10 px-4 py-2 text-[13px] font-medium text-ink-700 transition hover:bg-ink-900/[0.03]"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="focus-ring rounded-key bg-ink-900 px-4 py-2 text-[13px] font-medium text-white transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : modalMode === "add"
                    ? "Add Agent"
                    : "Save Changes"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </Shell>
  );
}