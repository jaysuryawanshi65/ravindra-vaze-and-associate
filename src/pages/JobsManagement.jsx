import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  X,
  Briefcase,
  MapPin,
  ExternalLink,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const EMPTY_FORM = {
  title: "",
  description: "",
  location: "",
  job_type: "Full Time",
  application_url: "",
  sort_order: 0,
  is_published: false,
};

export default function JobsManagement() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    loadJobs();
  }, []);

  // LOAD JOBS
  const loadJobs = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      alert("Unable to load jobs: " + error.message);
    } else {
      setJobs(data || []);
    }

    setLoading(false);
  };

  // ADD JOB
  const openAddForm = () => {
    setEditingJob(null);

    setForm({
      ...EMPTY_FORM,
      sort_order: jobs.length + 1,
    });

    setShowForm(true);
  };

  // EDIT JOB
  const openEditForm = (job) => {
    setEditingJob(job);

    setForm({
      title: job.title || "",
      description: job.description || "",
      location: job.location || "",
      job_type: job.job_type || "Full Time",
      application_url: job.application_url || "",
      sort_order: job.sort_order ?? 0,
      is_published: job.is_published ?? false,
    });

    setShowForm(true);
  };

  // SAVE JOB
  const saveJob = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Please enter job title.");
      return;
    }

    setSaving(true);

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
      job_type: form.job_type,
      application_url: form.application_url.trim(),
      sort_order: Number(form.sort_order) || 0,
      is_published: form.is_published,
    };

    let result;

    if (editingJob) {
      result = await supabase
        .from("jobs")
        .update(payload)
        .eq("id", editingJob.id);
    } else {
      result = await supabase.from("jobs").insert([payload]);
    }

    if (result.error) {
      alert("Unable to save job: " + result.error.message);
    } else {
      alert(
        editingJob ? "Job updated successfully!" : "Job added successfully!",
      );

      setShowForm(false);
      setEditingJob(null);
      setForm(EMPTY_FORM);

      await loadJobs();
    }

    setSaving(false);
  };

  // PUBLISH / UNPUBLISH
  const togglePublish = async (job) => {
    const { error } = await supabase
      .from("jobs")
      .update({ is_published: !job.is_published })
      .eq("id", job.id);

    if (error) {
      alert("Unable to update status: " + error.message);
      return;
    }

    await loadJobs();
  };

  // DELETE JOB
  const deleteJob = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?",
    );

    if (!confirmed) return;

    const { error } = await supabase.from("jobs").delete().eq("id", id);

    if (error) {
      alert("Delete failed: " + error.message);
      return;
    }

    await loadJobs();
  };

  // FILTER JOBS
  const filteredJobs = jobs.filter((job) => {
    const searchMatch =
      job.title?.toLowerCase().includes(search.toLowerCase()) ||
      job.location?.toLowerCase().includes(search.toLowerCase()) ||
      job.job_type?.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      statusFilter === "all" ||
      (statusFilter === "published" && job.is_published) ||
      (statusFilter === "draft" && !job.is_published);

    return searchMatch && statusMatch;
  });

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0b1f3a]">Jobs Management</h2>
          <p className="text-gray-500 mt-1">
            Manage and publish career opportunities.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={loadJobs}
            className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 px-4 py-2 bg-[#0b1f3a] text-white rounded-lg hover:bg-[#16365e]"
          >
            <Plus size={18} />
            Add Job
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border rounded-xl p-5">
          <p className="text-gray-500 text-sm">Total Jobs</p>
          <h3 className="text-3xl font-bold text-[#0b1f3a] mt-2">
            {jobs.length}
          </h3>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-gray-500 text-sm">Published Jobs</p>
          <h3 className="text-3xl font-bold text-green-600 mt-2">
            {jobs.filter((job) => job.is_published).length}
          </h3>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-gray-500 text-sm">Draft Jobs</p>
          <h3 className="text-3xl font-bold text-orange-500 mt-2">
            {jobs.filter((job) => !job.is_published).length}
          </h3>
        </div>
      </div>

      {/* SEARCH AND FILTER */}
      <div className="bg-white border rounded-xl p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-3 text-gray-400" />

          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:border-[#c39d31]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded-lg px-4 py-2 outline-none"
        >
          <option value="all">All Jobs</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {/* JOB LIST */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading jobs...</div>
      ) : filteredJobs.length === 0 ? (
        <div className="bg-white border rounded-xl text-center py-16">
          <Briefcase size={40} className="mx-auto text-gray-300 mb-3" />
          <h3 className="font-semibold text-gray-700">No jobs found</h3>
          <p className="text-gray-400 text-sm mt-1">
            Add your first job opportunity.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border rounded-xl p-5 hover:shadow-md transition"
            >
              <div className="flex justify-between gap-3">
                <div>
                  <h3 className="font-bold text-lg text-[#0b1f3a]">
                    {job.title}
                  </h3>

                  <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
                    {job.location && (
                      <span className="flex items-center gap-1">
                        <MapPin size={15} />
                        {job.location}
                      </span>
                    )}

                    {job.job_type && (
                      <span className="flex items-center gap-1">
                        <Briefcase size={15} />
                        {job.job_type}
                      </span>
                    )}
                  </div>
                </div>

                <span
                  className={`h-fit text-xs px-3 py-1 rounded-full ${
                    job.is_published
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {job.is_published ? "Published" : "Draft"}
                </span>
              </div>

              <p className="text-gray-600 text-sm mt-4 whitespace-pre-line line-clamp-3">
                {job.description || "No description provided."}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t mt-5 pt-4">
                {job.application_url ? (
                  <a
                    href={job.application_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-blue-600 flex items-center gap-1"
                  >
                    Application Link
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="text-xs text-gray-400">
                    No application link
                  </span>
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => togglePublish(job)}
                    title={job.is_published ? "Unpublish" : "Publish"}
                    className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"
                  >
                    {job.is_published ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>

                  <button
                    onClick={() => openEditForm(job)}
                    title="Edit"
                    className="p-2 rounded-lg hover:bg-blue-50 text-blue-600"
                  >
                    <Edit size={17} />
                  </button>

                  <button
                    onClick={() => deleteJob(job.id)}
                    title="Delete"
                    className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b">
              <h3 className="text-xl font-bold text-[#0b1f3a]">
                {editingJob ? "Edit Job" : "Add New Job"}
              </h3>

              <button
                onClick={() => setShowForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveJob} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Job Title *
                </label>

                <input
                  required
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Civil Engineer"
                  className="w-full border rounded-lg px-4 py-2 outline-none focus:border-[#c39d31]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Job Description
                </label>

                <textarea
                  rows="5"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Enter job responsibilities and requirements..."
                  className="w-full border rounded-lg px-4 py-2 outline-none focus:border-[#c39d31]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Location
                  </label>

                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) =>
                      setForm({ ...form, location: e.target.value })
                    }
                    placeholder="e.g. Pune, Maharashtra"
                    className="w-full border rounded-lg px-4 py-2 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Job Type
                  </label>

                  <select
                    value={form.job_type}
                    onChange={(e) =>
                      setForm({ ...form, job_type: e.target.value })
                    }
                    className="w-full border rounded-lg px-4 py-2 outline-none"
                  >
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Internship</option>
                    <option>Contract</option>
                    <option>Freelance</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Application URL
                </label>

                <input
                  type="url"
                  value={form.application_url}
                  onChange={(e) =>
                    setForm({ ...form, application_url: e.target.value })
                  }
                  placeholder="https://example.com/apply"
                  className="w-full border rounded-lg px-4 py-2 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Sort Order
                </label>

                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm({ ...form, sort_order: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-2 outline-none"
                />
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      is_published: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-[#0b1f3a]"
                />

                <span className="text-sm font-medium">
                  Publish this job on website
                </span>
              </label>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-[#0b1f3a] text-white rounded-lg hover:bg-[#16365e] disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingJob
                      ? "Update Job"
                      : "Save Job"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
