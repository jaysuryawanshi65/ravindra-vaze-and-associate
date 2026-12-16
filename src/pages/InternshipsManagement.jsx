import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Edit,
  Trash2,
  X,
  GraduationCap,
  MapPin,
  ExternalLink,
  Eye,
  EyeOff,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const EMPTY_FORM = {
  title: "",
  description: "",
  location: "",
  application_url: "",
  sort_order: 0,
  is_published: true,
};

export default function InternshipsManagement() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showForm, setShowForm] = useState(false);
  const [editingInternship, setEditingInternship] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  // LOAD INTERNSHIPS
  const loadInternships = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("internships")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      alert("Unable to load internships: " + error.message);
    } else {
      setInternships(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadInternships();
  }, []);

  // OPEN ADD FORM
  const openAddForm = () => {
    setEditingInternship(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  // OPEN EDIT FORM
  const openEditForm = (internship) => {
    setEditingInternship(internship);

    setForm({
      title: internship.title || "",
      description: internship.description || "",
      location: internship.location || "",
      application_url: internship.application_url || "",
      sort_order: internship.sort_order ?? 0,
      is_published: internship.is_published ?? false,
    });

    setShowForm(true);
  };

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // SAVE INTERNSHIP
  const saveInternship = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Please enter internship title.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        location: form.location.trim(),
        application_url: form.application_url.trim(),
        sort_order: Number(form.sort_order) || 0,
        is_published: form.is_published,
      };

      if (editingInternship) {
        const { error } = await supabase
          .from("internships")
          .update(payload)
          .eq("id", editingInternship.id);

        if (error) throw error;

        alert("Internship updated successfully!");
      } else {
        const { error } = await supabase
          .from("internships")
          .insert([payload]);

        if (error) throw error;

        alert("Internship added successfully!");
      }

      setShowForm(false);
      setEditingInternship(null);
      setForm(EMPTY_FORM);

      await loadInternships();
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  // PUBLISH / HIDE
  const togglePublish = async (internship) => {
    const { error } = await supabase
      .from("internships")
      .update({
        is_published: !internship.is_published,
      })
      .eq("id", internship.id);

    if (error) {
      alert(error.message);
      return;
    }

    await loadInternships();
  };

  // DELETE INTERNSHIP
  const deleteInternship = async (internship) => {
    const confirmed = window.confirm(
      `Delete "${internship.title}" permanently?`,
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("internships")
      .delete()
      .eq("id", internship.id);

    if (error) {
      alert("Delete failed: " + error.message);
      return;
    }

    alert("Internship deleted successfully!");

    await loadInternships();
  };

  // FILTER INTERNSHIPS
  const filteredInternships = internships.filter((internship) => {
    const matchesSearch = `${internship.title} ${internship.description} ${internship.location}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "published" && internship.is_published) ||
      (statusFilter === "hidden" && !internship.is_published);

    return matchesSearch && matchesStatus;
  });

  const publishedCount = internships.filter(
    (item) => item.is_published,
  ).length;

  const hiddenCount = internships.length - publishedCount;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0b1f3a]">
            Internships Management
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Manage internship opportunities displayed on your website.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={loadInternships}
            className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-bold text-[#0b1f3a] hover:bg-slate-100"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 rounded-lg bg-[#0b1f3a] px-5 py-3 text-sm font-bold text-white hover:bg-[#17365f]"
          >
            <Plus size={18} />
            Add Internship
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Total Internships" count={internships.length} />

        <StatCard
          title="Published"
          count={publishedCount}
          color="text-green-600"
        />

        <StatCard
          title="Hidden"
          count={hiddenCount}
          color="text-orange-500"
        />
      </div>

      {/* SEARCH AND FILTER */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search internships..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 outline-none focus:border-[#d5b13f]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 outline-none"
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="hidden">Hidden</option>
        </select>
      </div>

      {/* INTERNSHIP LIST */}
      {loading ? (
        <div className="py-16 text-center text-slate-500">
          Loading internships...
        </div>
      ) : filteredInternships.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <GraduationCap
            size={45}
            className="mx-auto text-slate-300"
          />

          <h3 className="mt-4 text-lg font-bold text-[#0b1f3a]">
            No Internships Found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Add your first internship opportunity.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredInternships.map((internship) => (
            <div
              key={internship.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#0b1f3a] text-[#d5b13f]">
                  <GraduationCap size={25} />
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    internship.is_published
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {internship.is_published ? "Published" : "Hidden"}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-[#0b1f3a]">
                {internship.title}
              </h3>

              {internship.location && (
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={16} className="text-[#c39d31]" />
                  {internship.location}
                </p>
              )}

              {internship.description && (
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                  {internship.description}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                <button
                  onClick={() => openEditForm(internship)}
                  className="flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100"
                >
                  <Edit size={14} />
                  Edit
                </button>

                <button
                  onClick={() => togglePublish(internship)}
                  className="flex items-center gap-1 rounded-lg bg-green-50 px-3 py-2 text-xs font-bold text-green-700 hover:bg-green-100"
                >
                  {internship.is_published ? (
                    <EyeOff size={14} />
                  ) : (
                    <Eye size={14} />
                  )}

                  {internship.is_published ? "Hide" : "Publish"}
                </button>

                <button
                  onClick={() => deleteInternship(internship)}
                  className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-100"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>

              {internship.application_url && (
                <a
                  href={internship.application_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-[#0b1f3a] px-4 py-2 text-sm font-bold text-[#0b1f3a] hover:bg-slate-50"
                >
                  Application Link
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h3 className="text-xl font-extrabold text-[#0b1f3a]">
                  {editingInternship
                    ? "Edit Internship"
                    : "Add Internship"}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Enter internship details below.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-full p-2 hover:bg-slate-100"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={saveInternship} className="space-y-4 p-5">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Internship Title *
                </label>

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Civil Engineering Internship"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#d5b13f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Enter internship details..."
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#d5b13f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Location
                </label>

                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Pune, Maharashtra"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#d5b13f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Application URL
                </label>

                <input
                  type="url"
                  name="application_url"
                  value={form.application_url}
                  onChange={handleChange}
                  placeholder="https://example.com/apply"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#d5b13f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Display Order
                </label>

                <input
                  type="number"
                  name="sort_order"
                  value={form.sort_order}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#d5b13f]"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-slate-50 p-4">
                <input
                  type="checkbox"
                  name="is_published"
                  checked={form.is_published}
                  onChange={handleChange}
                  className="h-4 w-4 accent-[#0b1f3a]"
                />

                <span className="text-sm font-bold text-slate-700">
                  Publish on website
                </span>
              </label>

              <div className="flex justify-end gap-3 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#0b1f3a] px-6 py-3 text-sm font-bold text-white hover:bg-[#17365f] disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingInternship
                      ? "Update Internship"
                      : "Add Internship"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, count, color = "text-[#0b1f3a]" }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{title}</p>

      <h3 className={`mt-3 text-3xl font-extrabold ${color}`}>
        {count}
      </h3>
    </div>
  );
}