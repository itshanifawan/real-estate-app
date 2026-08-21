"use client";

import { useEffect, useMemo, useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal, FormField, inputClass } from "@/components/ui/Modal";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  RefreshCw,
  Receipt,
  Wallet,
  CheckCircle2,
  Clock3,
  X,
} from "lucide-react";

interface Transaction {
  id: string;
  property: string;
  buyer: string;
  seller: string;
  amount: number;
  commission: number;
  status: "Completed" | "In Escrow" | "Pending Approval";
  date: string;
}

const STATUSES = ["All", "Completed", "In Escrow", "Pending Approval"] as const;

const emptyForm = {
  property: "",
  buyer: "",
  seller: "",
  amount: "",
  commission: "",
  status: "Pending Approval",
  date: new Date().toISOString().slice(0, 10),
};

function formatPKR(amount: number) {
  if (amount >= 10000000) {
    return `PKR ${(amount / 10000000).toFixed(2)} Cr`;
  }

  if (amount >= 100000) {
    return `PKR ${(amount / 100000).toFixed(2)} Lac`;
  }

  return `PKR ${amount.toLocaleString()}`;
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<(typeof STATUSES)[number]>("All");

  const [modalMode, setModalMode] = useState<"add" | "edit" | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  async function loadTransactions(showLoader = true) {
    if (showLoader) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }

    setError("");

    try {
      const res = await fetch("/api/transactions", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to load transactions");
      }

      const data = await res.json();
      setTransactions(data.transactions || []);
    } catch {
      setError("Unable to load transactions. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadTransactions();
  }, []);

  function openAdd() {
    setForm({
      ...emptyForm,
      date: new Date().toISOString().slice(0, 10),
    });
    setEditingId(null);
    setModalMode("add");
  }

  function openEdit(tx: Transaction) {
    setForm({
      property: tx.property,
      buyer: tx.buyer,
      seller: tx.seller,
      amount: String(tx.amount),
      commission: String(tx.commission),
      status: tx.status,
      date: tx.date,
    });

    setEditingId(tx.id);
    setModalMode("edit");
  }

  async function handleDelete(id: string) {
    if (!confirm(`Delete transaction ${id}? This cannot be undone.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/transactions/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Delete failed");
      }

      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch {
      alert("Unable to delete transaction. Please try again.");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.property || !form.buyer || !form.seller) {
      return;
    }

    setSaving(true);

    try {
      if (modalMode === "add") {
        const res = await fetch("/api/transactions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Unable to create transaction");
        }

        setTransactions((prev) => [data.transaction, ...prev]);
      }

      if (modalMode === "edit" && editingId) {
        const res = await fetch(`/api/transactions/${editingId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Unable to update transaction");
        }

        setTransactions((prev) =>
          prev.map((t) =>
            t.id === editingId ? data.transaction : t
          )
        );
      }

      setModalMode(null);
    } catch (err) {
      alert(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  const filteredTransactions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return transactions.filter((tx) => {
      const matchesStatus =
        statusFilter === "All" || tx.status === statusFilter;

      if (!query) {
        return matchesStatus;
      }

      const searchableText = [
        tx.id,
        tx.property,
        tx.buyer,
        tx.seller,
        tx.date,
      ]
        .join(" ")
        .toLowerCase();

      return matchesStatus && searchableText.includes(query);
    });
  }, [transactions, search, statusFilter]);

  const stats = useMemo(() => {
    const completed = transactions.filter(
      (t) => t.status === "Completed"
    );

    const escrow = transactions.filter(
      (t) => t.status === "In Escrow"
    );

    const pending = transactions.filter(
      (t) => t.status === "Pending Approval"
    );

    const totalVolume = transactions.reduce(
      (sum, t) => sum + Number(t.amount || 0),
      0
    );

    const totalCommission = transactions.reduce(
      (sum, t) => sum + Number(t.commission || 0),
      0
    );

    const completedCommission = completed.reduce(
      (sum, t) => sum + Number(t.commission || 0),
      0
    );

    return {
      total: transactions.length,
      completed: completed.length,
      escrow: escrow.length,
      pending: pending.length,
      totalVolume,
      totalCommission,
      completedCommission,
    };
  }, [transactions]);

  return (
    <Shell
      title="Transactions"
      subtitle="Track deals, commissions and transaction activity"
    >
      {/* Top Actions */}
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {STATUSES.map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`focus-ring rounded-key px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                statusFilter === status
                  ? "bg-ink-900 text-white"
                  : "border border-ink-900/10 bg-surface text-ink-700 hover:bg-ink-900/[0.03]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => loadTransactions(false)}
            disabled={refreshing}
            className="focus-ring flex items-center gap-1.5 rounded-key border border-ink-900/10 bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink-700 hover:bg-ink-900/[0.03] disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={openAdd}
            className="focus-ring flex items-center gap-1.5 rounded-key bg-ink-900 px-3.5 py-1.5 text-[13px] font-medium text-white hover:bg-ink-800"
          >
            <Plus size={14} />
            Add Transaction
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[12px] font-medium text-ink-400">
                Total Transactions
              </p>
              <p className="mt-1 font-display text-[23px] font-semibold text-ink-900">
                {stats.total}
              </p>
            </div>

            <div className="rounded-key bg-ink-900/[0.05] p-2 text-ink-700">
              <Receipt size={17} />
            </div>
          </div>

          <p className="mt-2 text-[11.5px] text-ink-400">
            {stats.completed} completed · {stats.pending} pending
          </p>
        </div>

        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[12px] font-medium text-ink-400">
                Deal Volume
              </p>
              <p className="mt-1 font-display text-[20px] font-semibold text-ink-900">
                {formatPKR(stats.totalVolume)}
              </p>
            </div>

            <div className="rounded-key bg-signal-blue/10 p-2 text-signal-blue">
              <Wallet size={17} />
            </div>
          </div>

          <p className="mt-2 text-[11.5px] text-ink-400">
            Across all recorded deals
          </p>
        </div>

        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[12px] font-medium text-ink-400">
                Commission Earned
              </p>
              <p className="mt-1 font-display text-[20px] font-semibold text-signal-green">
                {formatPKR(stats.totalCommission)}
              </p>
            </div>

            <div className="rounded-key bg-signal-green/10 p-2 text-signal-green">
              <CheckCircle2 size={17} />
            </div>
          </div>

          <p className="mt-2 text-[11.5px] text-ink-400">
            {formatPKR(stats.completedCommission)} from completed deals
          </p>
        </div>

        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[12px] font-medium text-ink-400">
                In Escrow
              </p>
              <p className="mt-1 font-display text-[23px] font-semibold text-ink-900">
                {stats.escrow}
              </p>
            </div>

            <div className="rounded-key bg-signal-orange/10 p-2 text-signal-orange">
              <Clock3 size={17} />
            </div>
          </div>

          <p className="mt-2 text-[11.5px] text-ink-400">
            Transactions awaiting completion
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transaction, property, buyer..."
            className="focus-ring h-9 w-full rounded-key border border-ink-900/10 bg-surface pl-9 pr-9 text-[12.5px] text-ink-900 placeholder:text-ink-400"
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ink-400 hover:bg-ink-900/[0.05] hover:text-ink-900"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <p className="text-[12px] text-ink-400">
          Showing{" "}
          <span className="font-medium text-ink-700">
            {filteredTransactions.length}
          </span>{" "}
          of {transactions.length} transactions
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 flex items-center justify-between rounded-key border border-signal-red/20 bg-signal-redBg px-4 py-3">
          <p className="text-[12.5px] text-signal-red">{error}</p>

          <button
            onClick={() => loadTransactions()}
            className="text-[12px] font-medium text-signal-red underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div className="rounded-key border border-ink-900/[0.06] bg-surface px-5 py-12 text-center shadow-card">
          <RefreshCw
            size={18}
            className="mx-auto animate-spin text-ink-400"
          />
          <p className="mt-3 text-[13px] text-ink-400">
            Loading transactions...
          </p>
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className="rounded-key border border-ink-900/[0.06] bg-surface px-5 py-14 text-center shadow-card">
          <Receipt
            size={24}
            className="mx-auto text-ink-300"
          />

          <p className="mt-3 text-[13px] font-medium text-ink-700">
            No transactions found
          </p>

          <p className="mt-1 text-[12px] text-ink-400">
            {search
              ? "Try changing your search or filters."
              : "Add your first transaction to start tracking deals."}
          </p>

          {!search && (
            <button
              onClick={openAdd}
              className="focus-ring mt-4 inline-flex items-center gap-1.5 rounded-key bg-ink-900 px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:bg-ink-800"
            >
              <Plus size={14} />
              Add Transaction
            </button>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-key border border-ink-900/[0.06] bg-surface shadow-card">
          {/* Desktop Table */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-ink-900/[0.06] bg-ink-900/[0.02]">
                  {[
                    "Transaction",
                    "Property",
                    "Buyer / Seller",
                    "Amount",
                    "Commission",
                    "Status",
                    "Date",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold uppercase tracking-wide text-ink-400"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((tx) => (
                  <tr
                    key={tx.id}
                    className="border-b border-ink-900/[0.05] last:border-0 hover:bg-ink-900/[0.015]"
                  >
                    <td className="px-5 py-4">
                      <p className="text-[13px] font-semibold text-ink-900">
                        {tx.id}
                      </p>
                    </td>

                    <td className="max-w-[180px] px-5 py-4">
                      <p className="truncate text-[13px] font-medium text-ink-700">
                        {tx.property}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-[13px] font-medium text-ink-700">
                        {tx.buyer}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-ink-400">
                        Seller: {tx.seller}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <p className="text-[13px] font-semibold text-ink-900">
                        {formatPKR(tx.amount)}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <p className="text-[13px] font-semibold text-signal-green">
                        {formatPKR(tx.commission)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={tx.status} />
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-[12.5px] text-ink-400">
                      {tx.date}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEdit(tx)}
                          title="Edit transaction"
                          className="focus-ring rounded-key p-1.5 text-ink-400 hover:bg-ink-900/[0.05] hover:text-ink-900"
                        >
                          <Pencil size={14} />
                        </button>

                        <button
                          onClick={() => handleDelete(tx.id)}
                          title="Delete transaction"
                          className="focus-ring rounded-key p-1.5 text-ink-400 hover:bg-signal-redBg hover:text-signal-red"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile / Tablet Cards */}
          <div className="divide-y divide-ink-900/[0.05] lg:hidden">
            {filteredTransactions.map((tx) => (
              <div key={tx.id} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-ink-900">
                      {tx.id}
                    </p>

                    <p className="mt-0.5 truncate text-[12.5px] text-ink-500">
                      {tx.property}
                    </p>
                  </div>

                  <StatusBadge status={tx.status} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-wide text-ink-400">
                      Buyer
                    </p>
                    <p className="mt-0.5 truncate text-[12.5px] font-medium text-ink-700">
                      {tx.buyer}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10.5px] uppercase tracking-wide text-ink-400">
                      Seller
                    </p>
                    <p className="mt-0.5 truncate text-[12.5px] font-medium text-ink-700">
                      {tx.seller}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10.5px] uppercase tracking-wide text-ink-400">
                      Deal Amount
                    </p>
                    <p className="mt-0.5 text-[12.5px] font-semibold text-ink-900">
                      {formatPKR(tx.amount)}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10.5px] uppercase tracking-wide text-ink-400">
                      Commission
                    </p>
                    <p className="mt-0.5 text-[12.5px] font-semibold text-signal-green">
                      {formatPKR(tx.commission)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-ink-900/[0.05] pt-3">
                  <p className="text-[11.5px] text-ink-400">
                    {tx.date}
                  </p>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(tx)}
                      className="focus-ring rounded-key p-1.5 text-ink-400 hover:bg-ink-900/[0.05] hover:text-ink-900"
                    >
                      <Pencil size={14} />
                    </button>

                    <button
                      onClick={() => handleDelete(tx.id)}
                      className="focus-ring rounded-key p-1.5 text-ink-400 hover:bg-signal-redBg hover:text-signal-red"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalMode && (
        <Modal
          title={
            modalMode === "add"
              ? "Add Transaction"
              : "Edit Transaction"
          }
          onClose={() => setModalMode(null)}
        >
          <form onSubmit={handleSubmit} className="space-y-3">
            <FormField label="Property">
              <input
                className={inputClass}
                required
                value={form.property}
                onChange={(e) =>
                  setForm({
                    ...form,
                    property: e.target.value,
                  })
                }
                placeholder="e.g. DHA Phase 6 Villa"
              />
            </FormField>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField label="Buyer">
                <input
                  className={inputClass}
                  required
                  value={form.buyer}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      buyer: e.target.value,
                    })
                  }
                  placeholder="Buyer name"
                />
              </FormField>

              <FormField label="Seller">
                <input
                  className={inputClass}
                  required
                  value={form.seller}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      seller: e.target.value,
                    })
                  }
                  placeholder="Seller name"
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField label="Amount (PKR)">
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  required
                  value={form.amount}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      amount: e.target.value,
                    })
                  }
                  placeholder="25000000"
                />
              </FormField>

              <FormField label="Commission (PKR)">
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  required
                  value={form.commission}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      commission: e.target.value,
                    })
                  }
                  placeholder="500000"
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField label="Status">
                <select
                  className={inputClass}
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value,
                    })
                  }
                >
                  <option>Pending Approval</option>
                  <option>In Escrow</option>
                  <option>Completed</option>
                </select>
              </FormField>

              <FormField label="Transaction Date">
                <input
                  type="date"
                  className={inputClass}
                  required
                  value={form.date}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      date: e.target.value,
                    })
                  }
                />
              </FormField>
            </div>

            {/* Commission Preview */}
            {Number(form.amount) > 0 &&
              Number(form.commission) > 0 && (
                <div className="rounded-key border border-signal-blue/15 bg-signal-blue/5 px-3 py-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] text-ink-500">
                      Commission rate
                    </span>

                    <span className="text-[12px] font-semibold text-signal-blue">
                      {(
                        (Number(form.commission) /
                          Number(form.amount)) *
                        100
                      ).toFixed(2)}
                      %
                    </span>
                  </div>
                </div>
              )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="focus-ring rounded-key border border-ink-900/10 px-4 py-2 text-[13px] font-medium text-ink-700 hover:bg-ink-900/[0.03]"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="focus-ring rounded-key bg-ink-900 px-4 py-2 text-[13px] font-medium text-white hover:bg-ink-800 disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : modalMode === "add"
                    ? "Add Transaction"
                    : "Save Changes"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </Shell>
  );
}