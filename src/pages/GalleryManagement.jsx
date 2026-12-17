import { useEffect, useState } from "react";
import {
  Images,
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
  ArrowUp,
  ArrowDown,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const BUCKET_NAME = "gallery-photos";

const CATEGORIES = [
  { id: "residential", label: "Residential Projects" },
  { id: "commercial", label: "Commercial Projects" },
  { id: "redevelopment", label: "Redevelopment" },
  { id: "site", label: "Site Visits" },
  { id: "meetings", label: "Meetings & Events" },
  { id: "other", label: "Other Activities" },
];

const EMPTY_FORM = {
  title: "",
  category: "residential",
  sort_order: 0,
  is_published: false,
};

export default function GalleryManagement() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showForm, setShowForm] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [files, setFiles] = useState([]);

  const [previewPhoto, setPreviewPhoto] = useState(null);

  useEffect(() => {
    loadPhotos();
  }, []);

  // =====================================
  // GET NEXT CATEGORY ORDER
  // =====================================

  const getNextCategoryOrder = (category) => {
    const categoryPhotos = photos.filter(
      (photo) => photo.category === category,
    );

    if (categoryPhotos.length === 0) return 1;

    return (
      Math.max(
        ...categoryPhotos.map((photo) => Number(photo.sort_order) || 0),
      ) + 1
    );
  };

  // =====================================
  // SORT PHOTOS WITHIN CATEGORY
  // =====================================

  const sortCategoryPhotos = (categoryPhotos) => {
    return [...categoryPhotos].sort((a, b) => {
      const difference =
        (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0);

      if (difference !== 0) return difference;

      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });
  };

  // =====================================
  // LOAD PHOTOS
  // =====================================

  const loadPhotos = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      alert("Unable to load gallery: " + error.message);
    } else {
      setPhotos(data || []);
    }

    setLoading(false);
  };

  // =====================================
  // OPEN ADD FORM
  // =====================================

  const openAddForm = () => {
    setEditingPhoto(null);

    const category = "residential";

    setForm({
      ...EMPTY_FORM,
      category,
      sort_order: getNextCategoryOrder(category),
    });

    setFiles([]);
    setShowForm(true);
  };

  // =====================================
  // OPEN EDIT FORM
  // =====================================

  const openEditForm = (photo) => {
    setEditingPhoto(photo);

    setForm({
      title: photo.title || "",
      category: photo.category || "other",
      sort_order: photo.sort_order ?? 0,
      is_published: photo.is_published ?? false,
    });

    setFiles([]);
    setShowForm(true);
  };

  // =====================================
  // UPLOAD PHOTO TO SUPABASE
  // =====================================

  const uploadPhoto = async (file) => {
    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "-");

    const filePath = `gallery/${Date.now()}-${crypto.randomUUID()}-${safeName}`;

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file);

    if (error) throw error;

    const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);

    return data.publicUrl;
  };

  // =====================================
  // SELECT FILES
  // =====================================

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    const validFiles = selectedFiles.filter((file) => {
      const validType = ["image/jpeg", "image/png", "image/webp"].includes(
        file.type,
      );

      const validSize = file.size <= 5 * 1024 * 1024;

      return validType && validSize;
    });

    if (validFiles.length !== selectedFiles.length) {
      alert("Only JPG, PNG and WEBP images up to 5 MB are allowed.");
    }

    setFiles(validFiles);
  };

  // =====================================
  // SAVE PHOTO / UPLOAD MULTIPLE
  // =====================================

  const savePhoto = async (e) => {
    e.preventDefault();

    if (!editingPhoto && files.length === 0) {
      alert("Please select at least one photo.");
      return;
    }

    setSaving(true);

    try {
      // EDIT EXISTING PHOTO

      if (editingPhoto) {
        const { error } = await supabase
          .from("gallery")
          .update({
            title: form.title.trim(),
            category: form.category,
            sort_order: Number(form.sort_order),
            is_published: form.is_published,
          })
          .eq("id", editingPhoto.id);

        if (error) throw error;

        alert("Photo updated successfully!");
      }

      // UPLOAD NEW PHOTOS
      else {
        const rows = [];

        // Get the next order for the selected category
        const startOrder = getNextCategoryOrder(form.category);

        for (let i = 0; i < files.length; i++) {
          const file = files[i];

          const imageUrl = await uploadPhoto(file);

          const fileTitle = file.name
            .replace(/\.[^/.]+$/, "")
            .replace(/[-_]/g, " ");

          rows.push({
            title: form.title.trim() || fileTitle,
            image_url: imageUrl,
            category: form.category,
            sort_order: startOrder + i,
            is_published: form.is_published,
          });
        }

        const { error } = await supabase.from("gallery").insert(rows);

        if (error) throw error;

        alert(`${rows.length} photo(s) uploaded successfully!`);
      }

      setShowForm(false);
      setEditingPhoto(null);
      setFiles([]);
      setForm(EMPTY_FORM);

      await loadPhotos();
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  // =====================================
  // PUBLISH / UNPUBLISH
  // =====================================

  const togglePublish = async (photo) => {
    const { error } = await supabase
      .from("gallery")
      .update({
        is_published: !photo.is_published,
      })
      .eq("id", photo.id);

    if (error) {
      alert(error.message);
      return;
    }

    await loadPhotos();
  };

  // =====================================
  // DELETE PHOTO
  // =====================================

  const deletePhoto = async (photo) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this photo permanently?",
    );

    if (!confirmed) return;

    try {
      if (photo.image_url) {
        const marker = `/${BUCKET_NAME}/`;
        const path = photo.image_url.split(marker)[1];

        if (path) {
          const { error: storageError } = await supabase.storage
            .from(BUCKET_NAME)
            .remove([decodeURIComponent(path)]);

          if (storageError) throw storageError;
        }
      }

      const { error } = await supabase
        .from("gallery")
        .delete()
        .eq("id", photo.id);

      if (error) throw error;

      alert("Photo deleted successfully!");

      setPreviewPhoto(null);

      await loadPhotos();
    } catch (error) {
      alert("Delete failed: " + error.message);
    }
  };

  // =====================================
  // CATEGORY-WISE CHANGE SORT ORDER
  // =====================================

  const changeSortOrder = async (photo, direction) => {
    // Get only photos from the same category
    const categoryPhotos = sortCategoryPhotos(
      photos.filter((item) => item.category === photo.category),
    );

    const currentIndex = categoryPhotos.findIndex(
      (item) => item.id === photo.id,
    );

    const targetIndex = currentIndex + direction;

    if (targetIndex < 0 || targetIndex >= categoryPhotos.length) {
      return;
    }

    const targetPhoto = categoryPhotos[targetIndex];

    const firstOrder = Number(photo.sort_order) || currentIndex + 1;

    const secondOrder = Number(targetPhoto.sort_order) || targetIndex + 1;

    // Update first photo
    const { error } = await supabase
      .from("gallery")
      .update({
        sort_order: secondOrder,
      })
      .eq("id", photo.id);

    if (error) {
      alert(error.message);
      return;
    }

    // Update second photo
    const { error: secondError } = await supabase
      .from("gallery")
      .update({
        sort_order: firstOrder,
      })
      .eq("id", targetPhoto.id);

    if (secondError) {
      alert(secondError.message);
      await loadPhotos();
      return;
    }

    await loadPhotos();
  };

  // =====================================
  // FILTER PHOTOS
  // =====================================

  const filteredPhotos = photos.filter((photo) => {
    const matchesSearch = `${photo.title || ""} ${photo.category || ""}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || photo.category === categoryFilter;

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "published" && photo.is_published) ||
      (statusFilter === "hidden" && !photo.is_published);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categoryName = (id) =>
    CATEGORIES.find((item) => item.id === id)?.label || id;

  // =====================================
  // LOADING
  // =====================================

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-slate-500">
        Loading gallery...
      </div>
    );
  }

  // =====================================
  // MAIN UI
  // =====================================

  return (
    <div className="space-y-6">
      {/* HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0b1f3a]">
            Gallery Management
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage portfolio photos and categories.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={loadPhotos}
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
            Add Photos
          </button>
        </div>
      </div>

      {/* STATISTICS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-slate-500">Total Photos</p>

          <h3 className="mt-2 text-3xl font-extrabold text-[#0b1f3a]">
            {photos.length}
          </h3>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-slate-500">Published</p>

          <h3 className="mt-2 text-3xl font-extrabold text-green-600">
            {photos.filter((p) => p.is_published).length}
          </h3>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-slate-500">Hidden</p>

          <h3 className="mt-2 text-3xl font-extrabold text-orange-500">
            {photos.filter((p) => !p.is_published).length}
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
            placeholder="Search photos..."
            className="w-full rounded-lg border py-3 pl-10 pr-3 outline-none focus:border-[#c39d31]"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg border px-4 py-3"
        >
          <option value="all">All Categories</option>

          {CATEGORIES.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>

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

      {/* PHOTO GRID */}

      {filteredPhotos.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed bg-white py-20 text-center">
          <Images size={45} className="mx-auto text-[#c39d31]" />

          <h3 className="mt-4 text-lg font-bold text-[#0b1f3a]">
            No Photos Found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Upload photos to start building your gallery.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredPhotos.map((photo) => {
            const categoryPhotos = sortCategoryPhotos(
              photos.filter((item) => item.category === photo.category),
            );

            const categoryIndex = categoryPhotos.findIndex(
              (item) => item.id === photo.id,
            );

            return (
              <div
                key={photo.id}
                className="overflow-hidden rounded-xl border bg-white shadow-sm"
              >
                <div className="group relative aspect-[4/3] bg-slate-100">
                  <img
                    src={photo.image_url}
                    alt={photo.title}
                    className="h-full w-full object-cover"
                  />

                  <button
                    onClick={() => setPreviewPhoto(photo)}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100"
                  >
                    <Eye size={30} className="text-white" />
                  </button>

                  <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
                      photo.is_published
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {photo.is_published ? "Published" : "Hidden"}
                  </span>
                </div>

                <div className="space-y-3 p-4">
                  <div>
                    <h3 className="font-bold text-[#0b1f3a]">
                      {photo.title || "Untitled Photo"}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {categoryName(photo.category)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t pt-3">
                    <div className="flex gap-1">
                      <button
                        disabled={categoryIndex === 0}
                        onClick={() => changeSortOrder(photo, -1)}
                        className="rounded-lg border p-2 disabled:opacity-30"
                        title="Move Up"
                      >
                        <ArrowUp size={16} />
                      </button>

                      <button
                        disabled={categoryIndex === categoryPhotos.length - 1}
                        onClick={() => changeSortOrder(photo, 1)}
                        className="rounded-lg border p-2 disabled:opacity-30"
                        title="Move Down"
                      >
                        <ArrowDown size={16} />
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => togglePublish(photo)}
                        className="rounded-lg border p-2 text-green-600"
                        title="Publish / Hide"
                      >
                        {photo.is_published ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>

                      <button
                        onClick={() => openEditForm(photo)}
                        className="rounded-lg border p-2 text-blue-600"
                        title="Edit"
                      >
                        <Edit size={17} />
                      </button>

                      <button
                        onClick={() => deletePhoto(photo)}
                        className="rounded-lg border p-2 text-red-600"
                        title="Delete"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ADD / EDIT MODAL */}

      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b p-5">
              <h3 className="text-xl font-extrabold text-[#0b1f3a]">
                {editingPhoto ? "Edit Photo" : "Upload Photos"}
              </h3>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X />
              </button>
            </div>

            <form onSubmit={savePhoto} className="space-y-5 p-5">
              {/* TITLE */}

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Photo Title
                </label>

                <input
                  value={form.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title: e.target.value,
                    })
                  }
                  placeholder="Leave blank to use file name"
                  className="w-full rounded-lg border p-3 outline-none focus:border-[#c39d31]"
                />
              </div>

              {/* CATEGORY */}

              <div>
                <label className="mb-2 block text-sm font-bold">Category</label>

                <select
                  value={form.category}
                  onChange={(e) => {
                    const category = e.target.value;

                    if (!editingPhoto) {
                      setForm({
                        ...form,
                        category,
                        sort_order: getNextCategoryOrder(category),
                      });
                    } else {
                      setForm({
                        ...form,
                        category,
                      });
                    }
                  }}
                  className="w-full rounded-lg border p-3"
                >
                  {CATEGORIES.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
                </select>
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
                    setForm({
                      ...form,
                      sort_order: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border p-3"
                />
              </div>

              {/* FILE UPLOAD */}

              {!editingPhoto && (
                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Select Photos
                  </label>

                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-center hover:border-[#c39d31]">
                    <Upload size={32} className="text-[#c39d31]" />

                    <span className="mt-3 text-sm font-bold text-[#0b1f3a]">
                      Click to select multiple photos
                    </span>

                    <span className="mt-1 text-xs text-slate-400">
                      JPG, PNG, WEBP · Maximum 5 MB each
                    </span>

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  {files.length > 0 && (
                    <p className="mt-3 text-sm font-semibold text-green-600">
                      {files.length} photo(s) selected
                    </p>
                  )}
                </div>
              )}

              {/* PUBLISH STATUS */}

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
                    : editingPhoto
                      ? "Update Photo"
                      : "Upload Photos"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PHOTO PREVIEW */}

      {previewPhoto && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setPreviewPhoto(null)}
        >
          <button className="absolute right-5 top-5 text-white">
            <X size={30} />
          </button>

          <div
            className="max-h-[90vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={previewPhoto.image_url}
              alt={previewPhoto.title}
              className="max-h-[80vh] max-w-full rounded-lg object-contain"
            />

            <p className="mt-3 text-center font-bold text-white">
              {previewPhoto.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
