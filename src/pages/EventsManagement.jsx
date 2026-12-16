import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  Calendar,
  X,
  Images,
  Tags,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const EMPTY_FORM = {
  title: "",
  description: "",
  category: "ultratech",
  event_date: "",
  is_published: true,
};

export default function EventsManagement() {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [files, setFiles] = useState([]);

  // CATEGORY STATES
  const [showCategories, setShowCategories] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [categoryForm, setCategoryForm] = useState({
    name: "",
  });

  const [categorySaving, setCategorySaving] = useState(false);

  useEffect(() => {
    loadEvents();
    loadCategories();
  }, []);

  // LOAD EVENTS
  const loadEvents = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      alert("Unable to load events: " + error.message);
    } else {
      setEvents(data || []);
    }

    setLoading(false);
  };

  // LOAD CATEGORIES
  const loadCategories = async () => {
    const { data, error } = await supabase
      .from("event_categories")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      alert("Unable to load categories: " + error.message);
      return;
    }

    setCategories(data || []);
  };

  // CREATE CATEGORY SLUG
  const createSlug = (name) => {
    return name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  // OPEN CATEGORY FORM
  const openCategoryForm = (category = null) => {
    setEditingCategory(category);

    setCategoryForm({
      name: category?.name || "",
    });

    setShowCategoryForm(true);
  };

  // SAVE CATEGORY
  const saveCategory = async (e) => {
    e.preventDefault();

    const name = categoryForm.name.trim();

    if (!name) {
      alert("Please enter category name.");
      return;
    }

    const slug = createSlug(name);

    if (!slug) {
      alert("Please enter a valid category name.");
      return;
    }

    setCategorySaving(true);

    try {
      if (editingCategory) {
        // UPDATE CATEGORY NAME
        const { error } = await supabase
          .from("event_categories")
          .update({ name })
          .eq("id", editingCategory.id);

        if (error) throw error;

        alert("Category updated successfully!");
      } else {
        // CREATE NEW CATEGORY
        const { error } = await supabase.from("event_categories").insert({
          name,
          slug,
          sort_order: categories.length + 1,
          is_active: true,
        });

        if (error) {
          if (error.code === "23505") {
            throw new Error("This category already exists.");
          }

          throw error;
        }

        alert("Category created successfully!");
      }

      setShowCategoryForm(false);
      setEditingCategory(null);
      setCategoryForm({ name: "" });

      await loadCategories();
    } catch (error) {
      alert("Category error: " + error.message);
    } finally {
      setCategorySaving(false);
    }
  };

  // ACTIVATE / DEACTIVATE CATEGORY
  const toggleCategory = async (category) => {
    const { error } = await supabase
      .from("event_categories")
      .update({
        is_active: !category.is_active,
      })
      .eq("id", category.id);

    if (error) {
      alert("Unable to update category: " + error.message);
      return;
    }

    await loadCategories();
  };

  // DELETE CATEGORY
  const deleteCategory = async (category) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`,
    );

    if (!confirmed) return;

    // CHECK WHETHER EVENTS USE THIS CATEGORY
    const { count, error: checkError } = await supabase
      .from("events")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("category", category.slug);

    if (checkError) {
      alert("Unable to check category usage: " + checkError.message);
      return;
    }

    if (count > 0) {
      alert(
        `This category contains ${count} event photo(s). Please deactivate it instead of deleting it.`,
      );
      return;
    }

    const { error } = await supabase
      .from("event_categories")
      .delete()
      .eq("id", category.id);

    if (error) {
      alert("Delete failed: " + error.message);
      return;
    }

    alert("Category deleted successfully!");

    await loadCategories();
  };

  // OPEN ADD EVENT FORM
  const openAddForm = () => {
    const firstCategory = categories.find((category) => category.is_active);

    if (!firstCategory) {
      alert("Please create or activate a category first.");
      return;
    }

    setEditingEvent(null);

    setForm({
      ...EMPTY_FORM,
      category: firstCategory.slug,
    });

    setFiles([]);
    setShowForm(true);
  };

  // OPEN EDIT EVENT FORM
  const openEditForm = (event) => {
    setEditingEvent(event);

    setForm({
      title: event.title || "",
      description: event.description || "",
      category: event.category || "ultratech",
      event_date: event.event_date || "",
      is_published: event.is_published ?? true,
    });

    setFiles([]);
    setShowForm(true);
  };

  // UPLOAD PHOTO
  const uploadPhoto = async (file) => {
    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "-");

    const filePath = `${Date.now()}-${crypto.randomUUID()}-${safeName}`;

    const { error } = await supabase.storage
      .from("event-photos")
      .upload(filePath, file);

    if (error) throw error;

    const { data } = supabase.storage
      .from("event-photos")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  // SAVE EVENT
  const saveEvent = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Please enter event title.");
      return;
    }

    if (!editingEvent && files.length === 0) {
      alert("Please select at least one event photo.");
      return;
    }

    setSaving(true);

    try {
      const uploadedUrls = [];

      for (const file of files) {
        const url = await uploadPhoto(file);
        uploadedUrls.push(url);
      }

      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        event_date: form.event_date || null,
        is_published: form.is_published,
      };

      if (editingEvent) {
        const { error } = await supabase
          .from("events")
          .update(payload)
          .eq("id", editingEvent.id);

        if (error) throw error;
      }

      if (!editingEvent || uploadedUrls.length > 0) {
        const rows = uploadedUrls.map((url, index) => ({
          ...payload,
          image_url: url,
          sort_order: events.length + index,
        }));

        if (rows.length > 0) {
          const { error } = await supabase.from("events").insert(rows);

          if (error) throw error;
        }
      }

      alert(
        editingEvent
          ? "Event updated successfully!"
          : "Event added successfully!",
      );

      setShowForm(false);
      setForm(EMPTY_FORM);
      setFiles([]);
      setEditingEvent(null);

      await loadEvents();
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  // PUBLISH / UNPUBLISH EVENT
  const togglePublish = async (event) => {
    const { error } = await supabase
      .from("events")
      .update({
        is_published: !event.is_published,
      })
      .eq("id", event.id);

    if (error) {
      alert(error.message);
      return;
    }

    await loadEvents();
  };

  // DELETE EVENT PHOTO
  const deleteEvent = async (event) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event photo?",
    );

    if (!confirmed) return;

    try {
      if (event.image_url) {
        const marker = "/event-photos/";
        const path = event.image_url.split(marker)[1];

        if (path) {
          const { error: storageError } = await supabase.storage
            .from("event-photos")
            .remove([decodeURIComponent(path)]);

          if (storageError) throw storageError;
        }
      }

      const { error } = await supabase
        .from("events")
        .delete()
        .eq("id", event.id);

      if (error) throw error;

      await loadEvents();
    } catch (error) {
      alert("Delete failed: " + error.message);
    }
  };

  // FILTER EVENTS
  const filteredEvents = events.filter((event) =>
    `${event.title} ${event.description} ${event.category}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  // CATEGORY NAME
  const categoryName = (slug) =>
    categories.find((category) => category.slug === slug)?.name || slug;

  return (
    <div>
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-7">
        <div>
          <h3 className="text-2xl font-bold text-[#0b1f3a]">
            Events Management
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Add, edit and manage website event photos.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => {
              loadEvents();
              loadCategories();
            }}
            className="flex items-center gap-2 bg-white border px-4 py-3 rounded-lg"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={() => setShowCategories(true)}
            className="flex items-center gap-2 bg-[#c39d31] text-white px-5 py-3 rounded-lg"
          >
            <Tags size={18} />
            Manage Categories
          </button>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 bg-[#0b1f3a] text-white px-5 py-3 rounded-lg"
          >
            <Plus size={18} />
            Add Event
          </button>
        </div>
      </div>

      {/* CATEGORY SUMMARY */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-7">
        {categories
          .filter((item) => item.is_active)
          .map((category) => (
            <div
              key={category.id}
              className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-[#c39d31]"
            >
              <p className="text-sm text-gray-500">{category.name}</p>

              <p className="text-xl font-bold text-[#0b1f3a] mt-1">
                {
                  events.filter((event) => event.category === category.slug)
                    .length
                }
              </p>

              <p className="text-xs text-gray-400 mt-1">Event photos</p>
            </div>
          ))}
      </div>

      {/* SEARCH */}
      <div className="bg-white p-4 rounded-xl shadow-sm mb-6 relative">
        <Search className="absolute left-7 top-7 text-gray-400" size={19} />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search events..."
          className="w-full border rounded-lg pl-11 pr-4 py-3 outline-none focus:border-[#c39d31]"
        />
      </div>

      {/* EVENT COUNT */}
      <div className="mb-4 text-sm text-gray-600">
        Showing <b>{filteredEvents.length}</b> event photos
      </div>

      {/* EVENT GRID */}
      {loading ? (
        <div className="bg-white p-12 rounded-xl text-center">
          Loading events...
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="bg-white p-16 rounded-xl text-center shadow-sm">
          <Images size={50} className="mx-auto text-[#c39d31]" />

          <h3 className="text-xl font-bold text-[#0b1f3a] mt-4">
            No Events Found
          </h3>

          <p className="text-gray-500 mt-2">
            Start by adding your first event.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden"
            >
              <div className="aspect-[4/3] bg-gray-100">
                {event.image_url && (
                  <img
                    src={event.image_url}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="p-5">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-xs font-semibold bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full">
                    {categoryName(event.category)}
                  </span>

                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      event.is_published
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {event.is_published ? "Published" : "Draft"}
                  </span>
                </div>

                <h4 className="font-bold text-lg text-[#0b1f3a] mt-4">
                  {event.title}
                </h4>

                <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                  {event.description}
                </p>

                {event.event_date && (
                  <p className="text-xs text-gray-500 mt-3 flex items-center gap-2">
                    <Calendar size={14} />
                    {new Date(event.event_date).toLocaleDateString("en-IN")}
                  </p>
                )}

                <div className="flex gap-2 mt-5">
                  <button
                    onClick={() => openEditForm(event)}
                    className="flex-1 flex justify-center items-center gap-2 bg-blue-50 text-blue-700 py-2 rounded-lg"
                  >
                    <Edit size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() => togglePublish(event)}
                    title="Toggle visibility"
                    className="p-2 bg-yellow-50 text-yellow-700 rounded-lg"
                  >
                    {event.is_published ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>

                  <button
                    onClick={() => deleteEvent(event)}
                    className="p-2 bg-red-50 text-red-600 rounded-lg"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CATEGORY MANAGEMENT MODAL */}
      {showCategories && (
        <div className="fixed inset-0 z-[110] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="bg-[#0b1f3a] text-white p-6 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Manage Categories</h3>

                <p className="text-sm text-gray-300 mt-1">
                  Create and manage your event categories.
                </p>
              </div>

              <button
                onClick={() => setShowCategories(false)}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <X size={22} />
              </button>
            </div>

            <div className="p-6">
              <button
                onClick={() => openCategoryForm()}
                className="w-full flex justify-center items-center gap-2 bg-[#c39d31] text-white font-bold py-3 rounded-lg mb-6"
              >
                <Plus size={18} />
                Create New Category
              </button>

              <div className="space-y-3">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className="border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-[#0b1f3a]">
                        {category.name}
                      </h4>

                      <p className="text-xs text-gray-400 mt-1">
                        {category.slug}
                      </p>

                      <span
                        className={`inline-block mt-2 text-xs font-semibold px-3 py-1 rounded-full ${
                          category.is_active
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {category.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => openCategoryForm(category)}
                        title="Edit category"
                        className="p-2 bg-blue-50 text-blue-700 rounded-lg"
                      >
                        <Edit size={17} />
                      </button>

                      <button
                        onClick={() => toggleCategory(category)}
                        title={category.is_active ? "Deactivate" : "Activate"}
                        className="p-2 bg-yellow-50 text-yellow-700 rounded-lg"
                      >
                        {category.is_active ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>

                      <button
                        onClick={() => deleteCategory(category)}
                        title="Delete category"
                        className="p-2 bg-red-50 text-red-600 rounded-lg"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}

                {categories.length === 0 && (
                  <p className="text-center text-gray-500 py-8">
                    No categories available.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT CATEGORY FORM */}
      {showCategoryForm && (
        <div className="fixed inset-0 z-[120] bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={saveCategory}
            className="bg-white rounded-2xl shadow-xl w-full max-w-md"
          >
            <div className="bg-[#0b1f3a] text-white p-5 flex justify-between items-center">
              <h3 className="text-lg font-bold">
                {editingCategory ? "Edit Category" : "Create Category"}
              </h3>

              <button
                type="button"
                onClick={() => setShowCategoryForm(false)}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <X size={21} />
              </button>
            </div>

            <div className="p-6">
              <label className="block text-sm font-semibold text-[#0b1f3a]">
                Category Name
                <input
                  type="text"
                  required
                  autoFocus
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ name: e.target.value })}
                  placeholder="Example: Site Visits"
                  className="w-full border rounded-lg px-4 py-3 mt-2 outline-none focus:border-[#c39d31] font-normal"
                />
              </label>

              <button
                type="submit"
                disabled={categorySaving}
                className="w-full mt-6 bg-[#c39d31] hover:bg-[#b18b26] disabled:opacity-50 text-white font-bold py-3 rounded-lg"
              >
                {categorySaving
                  ? "Saving..."
                  : editingCategory
                    ? "Update Category"
                    : "Create Category"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD / EDIT EVENT MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={saveEvent}
            className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-[#0b1f3a] text-white p-6 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">
                  {editingEvent ? "Edit Event" : "Add New Event"}
                </h3>

                <p className="text-sm text-gray-300 mt-1">
                  Manage event details and photos.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <X size={22} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <label className="block text-sm font-semibold">
                Event Title
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full border rounded-lg px-4 py-3 mt-2 font-normal"
                  placeholder="Enter event title"
                />
              </label>

              <label className="block text-sm font-semibold">
                Description
                <textarea
                  rows="3"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-3 mt-2 font-normal"
                  placeholder="Enter event description"
                />
              </label>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block text-sm font-semibold">
                  Category
                  <select
                    required
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full border rounded-lg px-4 py-3 mt-2 bg-white"
                  >
                    {categories
                      .filter(
                        (category) =>
                          category.is_active || category.slug === form.category,
                      )
                      .map((category) => (
                        <option key={category.id} value={category.slug}>
                          {category.name}
                        </option>
                      ))}
                  </select>
                </label>

                <label className="block text-sm font-semibold">
                  Event Date
                  <input
                    type="date"
                    value={form.event_date}
                    onChange={(e) =>
                      setForm({ ...form, event_date: e.target.value })
                    }
                    className="w-full border rounded-lg px-4 py-3 mt-2"
                  />
                </label>
              </div>

              <label className="block text-sm font-semibold">
                Event Photos
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => setFiles(Array.from(e.target.files || []))}
                  className="w-full border rounded-lg px-4 py-3 mt-2 font-normal"
                />
                <span className="block text-xs text-gray-500 mt-2">
                  Select multiple photos. Existing photos will remain when
                  editing.
                </span>
              </label>

              {files.length > 0 && (
                <p className="text-sm text-green-700">
                  {files.length} photo(s) selected
                </p>
              )}

              <label className="flex items-center gap-3 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      is_published: e.target.checked,
                    })
                  }
                  className="w-4 h-4"
                />
                Publish on website
              </label>

              <button
                type="submit"
                disabled={saving}
                className="w-full bg-[#c39d31] hover:bg-[#b18b26] disabled:opacity-50 text-white font-bold py-4 rounded-lg"
              >
                {saving
                  ? "Saving..."
                  : editingEvent
                    ? "Update Event"
                    : "Save Event"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
