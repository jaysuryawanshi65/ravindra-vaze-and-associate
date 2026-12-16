import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Upload,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  X,
  Save,
  BookOpen,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const BUCKET_NAME = "gallery-photos";

const EMPTY_FORM = {
  title: "",
  description: "",
  duration: "",
  course_url: "",
  image_url: "",
  is_published: false,
  sort_order: 0,
};

export default function CoursesManagement() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    loadCourses();
  }, []);

  // LOAD COURSES
  const loadCourses = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      alert("Unable to load courses: " + error.message);
    } else {
      setCourses(data || []);
    }

    setLoading(false);
  };

  // OPEN ADD FORM
  const openAddForm = () => {
    setEditingCourse(null);
    setForm({
      ...EMPTY_FORM,
      sort_order: courses.length + 1,
    });
    setImageFile(null);
    setShowForm(true);
  };

  // OPEN EDIT FORM
  const openEditForm = (course) => {
    setEditingCourse(course);

    setForm({
      title: course.title || "",
      description: course.description || "",
      duration: course.duration || "",
      course_url: course.course_url || "",
      image_url: course.image_url || "",
      is_published: course.is_published ?? false,
      sort_order: course.sort_order ?? 0,
    });

    setImageFile(null);
    setShowForm(true);
  };

  // IMAGE UPLOAD
  const uploadImage = async (file) => {
    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "-");

    const filePath = `courses/${Date.now()}-${crypto.randomUUID()}-${safeName}`;

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file);

    if (error) throw error;

    const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);

    return data.publicUrl;
  };

  // SAVE COURSE
  const saveCourse = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Please enter course title.");
      return;
    }

    if (!editingCourse && !imageFile) {
      alert("Please select a course image.");
      return;
    }

    setSaving(true);

    try {
      let imageUrl = form.image_url;

      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        duration: form.duration.trim(),
        course_url: form.course_url.trim(),
        image_url: imageUrl,
        is_published: form.is_published,
        sort_order: Number(form.sort_order),
      };

      if (editingCourse) {
        const { error } = await supabase
          .from("courses")
          .update(payload)
          .eq("id", editingCourse.id);

        if (error) throw error;

        alert("Course updated successfully!");
      } else {
        const { error } = await supabase.from("courses").insert([payload]);

        if (error) throw error;

        alert("Course added successfully!");
      }

      setShowForm(false);
      setEditingCourse(null);
      setForm(EMPTY_FORM);
      setImageFile(null);

      await loadCourses();
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  // PUBLISH / UNPUBLISH
  const togglePublish = async (course) => {
    const { error } = await supabase
      .from("courses")
      .update({
        is_published: !course.is_published,
      })
      .eq("id", course.id);

    if (error) {
      alert(error.message);
      return;
    }

    await loadCourses();
  };

  // DELETE COURSE
  const deleteCourse = async (course) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?",
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("courses")
      .delete()
      .eq("id", course.id);

    if (error) {
      alert("Delete failed: " + error.message);
      return;
    }

    alert("Course deleted successfully!");
    await loadCourses();
  };

  // SEARCH AND FILTER
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = `${course.title} ${course.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "published" && course.is_published) ||
      (statusFilter === "hidden" && !course.is_published);

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-slate-500">
        Loading courses...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0b1f3a]">
            Courses Management
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage courses displayed on your website.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={loadCourses}
            className="flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-bold"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 rounded-lg bg-[#0b1f3a] px-5 py-3 text-sm font-bold text-white"
          >
            <Plus size={18} />
            Add Course
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-slate-500">Total Courses</p>
          <h3 className="mt-2 text-3xl font-extrabold text-[#0b1f3a]">
            {courses.length}
          </h3>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-slate-500">Published</p>
          <h3 className="mt-2 text-3xl font-extrabold text-green-600">
            {courses.filter((c) => c.is_published).length}
          </h3>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-slate-500">Hidden</p>
          <h3 className="mt-2 text-3xl font-extrabold text-orange-500">
            {courses.filter((c) => !c.is_published).length}
          </h3>
        </div>
      </div>

      {/* SEARCH AND FILTER */}
      <div className="flex flex-col gap-3 rounded-xl border bg-white p-4 md:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses..."
            className="w-full rounded-lg border py-3 pl-10 pr-3 outline-none focus:border-[#c39d31]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border px-4 py-3"
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="hidden">Hidden</option>
        </select>
      </div>

      {/* COURSE GRID */}
      {filteredCourses.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed bg-white py-20 text-center">
          <BookOpen size={45} className="mx-auto text-[#c39d31]" />

          <h3 className="mt-4 text-lg font-bold text-[#0b1f3a]">
            No Courses Found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Add courses to start building your course section.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="overflow-hidden rounded-xl border bg-white shadow-sm"
            >
              <div className="relative aspect-[16/9] bg-slate-100">
                {course.image_url && (
                  <img
                    src={course.image_url}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                )}

                <span
                  className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
                    course.is_published
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {course.is_published ? "Published" : "Hidden"}
                </span>
              </div>

              <div className="space-y-3 p-4">
                <div>
                  <h3 className="font-bold text-[#0b1f3a]">{course.title}</h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {course.description || "No description"}
                  </p>

                  {course.duration && (
                    <p className="mt-2 text-xs font-bold text-[#a17e24]">
                      Duration: {course.duration}
                    </p>
                  )}
                </div>

                <div className="flex justify-end gap-2 border-t pt-3">
                  <button
                    onClick={() => togglePublish(course)}
                    className="rounded-lg border p-2 text-green-600"
                    title="Publish / Hide"
                  >
                    {course.is_published ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>

                  <button
                    onClick={() => openEditForm(course)}
                    className="rounded-lg border p-2 text-blue-600"
                    title="Edit"
                  >
                    <Edit size={17} />
                  </button>

                  <button
                    onClick={() => deleteCourse(course)}
                    className="rounded-lg border p-2 text-red-600"
                    title="Delete"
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b p-5">
              <h3 className="text-xl font-extrabold text-[#0b1f3a]">
                {editingCourse ? "Edit Course" : "Add New Course"}
              </h3>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X />
              </button>
            </div>

            <form onSubmit={saveCourse} className="space-y-5 p-5">
              {/* TITLE */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Course Title *
                </label>

                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Enter course title"
                  className="w-full rounded-lg border p-3"
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Description
                </label>

                <textarea
                  rows="4"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Enter course description"
                  className="w-full rounded-lg border p-3"
                />
              </div>

              {/* DURATION */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Course Duration
                </label>

                <input
                  value={form.duration}
                  onChange={(e) =>
                    setForm({ ...form, duration: e.target.value })
                  }
                  placeholder="Example: 3 Months"
                  className="w-full rounded-lg border p-3"
                />
              </div>

              {/* COURSE URL */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Course Link
                </label>

                <input
                  type="url"
                  value={form.course_url}
                  onChange={(e) =>
                    setForm({ ...form, course_url: e.target.value })
                  }
                  placeholder="https://example.com/course"
                  className="w-full rounded-lg border p-3"
                />
              </div>

              {/* IMAGE */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Course Image {!editingCourse && "*"}
                </label>

                {form.image_url && !imageFile && (
                  <img
                    src={form.image_url}
                    alt="Current course"
                    className="mb-3 h-36 w-full rounded-lg object-cover"
                  />
                )}

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 p-6 text-center hover:border-[#c39d31]">
                  <Upload size={30} className="text-[#c39d31]" />

                  <span className="mt-2 text-sm font-bold text-[#0b1f3a]">
                    Click to select image
                  </span>

                  <span className="mt-1 text-xs text-slate-400">
                    JPG, PNG, WEBP · Maximum 5 MB
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (!file) return;

                      if (file.size > 5 * 1024 * 1024) {
                        alert("Image must be under 5 MB.");
                        e.target.value = "";
                        return;
                      }

                      setImageFile(file);
                    }}
                    className="hidden"
                  />
                </label>

                {imageFile && (
                  <p className="mt-2 text-sm font-semibold text-green-600">
                    {imageFile.name}
                  </p>
                )}
              </div>

              {/* SORT ORDER */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Display Order
                </label>

                <input
                  type="number"
                  min="0"
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm({ ...form, sort_order: e.target.value })
                  }
                  className="w-full rounded-lg border p-3"
                />
              </div>

              {/* PUBLISH */}
              <label className="flex items-center gap-3 rounded-lg bg-slate-50 p-4">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      is_published: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#0b1f3a]"
                />

                <span className="text-sm font-bold text-[#0b1f3a]">
                  Publish on website
                </span>
              </label>

              {/* BUTTONS */}
              <div className="flex justify-end gap-3 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border px-5 py-3 text-sm font-bold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-lg bg-[#0b1f3a] px-6 py-3 text-sm font-bold text-white disabled:opacity-50"
                >
                  <Save size={17} />
                  {saving
                    ? "Saving..."
                    : editingCourse
                      ? "Update Course"
                      : "Add Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
