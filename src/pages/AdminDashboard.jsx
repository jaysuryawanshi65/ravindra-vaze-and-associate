import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Search,
  RefreshCw,
  Eye,
  Trash2,
  MessageCircle,
  X,
  Mail,
  Phone,
  Calendar,
  Filter,
  Menu,
  ArrowLeft,
} from "lucide-react";

import { supabase } from "../lib/supabase";
import EventsManagement from "./EventsManagement";
import GalleryManagement from "./GalleryManagement";
import CoursesManagement from "./CoursesManagement";
import InternshipsManagement from "./InternshipsManagement";
import JobsManagement from "./JobsManagement";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [enquiries, setEnquiries] = useState([]);
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const [counts, setCounts] = useState({
    enquiries: 0,
    events: 0,
    gallery: 0,
    courses: 0,
    internships: 0,
    jobs: 0,
  });

  // SIDEBAR MENU
  const menuItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Enquiries", icon: "📩" },
    { name: "Events", icon: "📅" },
    { name: "Gallery", icon: "🖼️" },
    { name: "Courses", icon: "📚" },
    { name: "Internships", icon: "🎓" },
    { name: "Jobs", icon: "💼" },
    { name: "Settings", icon: "⚙️" },
  ];

  // INITIAL AUTHENTICATION
  useEffect(() => {
    checkAdmin();
  }, []);

  useEffect(() => {
    if (activeMenu === "Enquiries") {
      loadEnquiries();
    }

    if (["Gallery", "Events", "Courses"].includes(activeMenu)) {
      loadCounts();
    }
  }, [activeMenu]);

  // CHECK ADMIN
  const checkAdmin = async () => {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      navigate("/admin");
      return;
    }

    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id, is_active")
      .eq("user_id", user.id)
      .eq("is_active", true)
      .maybeSingle();

    if (adminError || !admin) {
      await supabase.auth.signOut();
      navigate("/admin");
      return;
    }

    setEmail(user.email);

    await loadCounts();

    setLoading(false);
  };

  // LOAD DASHBOARD COUNTS
  const loadCounts = async () => {
    const tables = [
      "enquiries",
      "events",
      "gallery",
      "courses",
      "internships",
      "jobs",
    ];

    const results = await Promise.all(
      tables.map((table) =>
        supabase.from(table).select("*", {
          count: "exact",
          head: true,
        }),
      ),
    );

    const newCounts = {};

    tables.forEach((table, index) => {
      newCounts[table] = results[index].count || 0;
    });

    setCounts(newCounts);
  };

  // LOAD ENQUIRIES
  const loadEnquiries = async () => {
    setEnquiryLoading(true);

    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Enquiry loading error:", error);
      toast.error("Unable to load enquiries: " + error.message);
    } else {
      setEnquiries(data || []);
    }

    setEnquiryLoading(false);
  };

  // UPDATE ENQUIRY STATUS
  const updateStatus = async (id, newStatus) => {
    const { error } = await supabase
      .from("enquiries")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      toast.error("Status update failed: " + error.message);
      return;
    }

    setEnquiries((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item,
      ),
    );

    if (selectedEnquiry?.id === id) {
      setSelectedEnquiry((previous) => ({
        ...previous,
        status: newStatus,
      }));
    }

    toast.success("Enquiry status updated successfully!");
  };

  // DELETE ENQUIRY
  const deleteEnquiry = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?",
    );

    if (!confirmed) return;

    const { error } = await supabase.from("enquiries").delete().eq("id", id);

    if (error) {
      toast.error("Delete failed: " + error.message);
      return;
    }

    setEnquiries((previous) => previous.filter((item) => item.id !== id));

    setSelectedEnquiry(null);

    loadCounts();

    toast.success("Enquiry deleted successfully!");
  };

  // WHATSAPP REPLY
  const openWhatsApp = (phone, name) => {
    if (!phone) {
      toast.warning("Customer phone number is not available.");
      return;
    }

    let number = phone.replace(/\D/g, "");

    if (number.length === 10) {
      number = "91" + number;
    }

    const message = `Hello ${name || "Customer"},

Thank you for contacting Ravindra Vaze & Associates.

We have received your enquiry. We would be happy to assist you.

Regards,
Ravindra Vaze & Associates`;

    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  // LOGOUT
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin");
  };

  // MOBILE MENU SELECTION
  const handleMenuSelect = (menuName) => {
    setActiveMenu(menuName);
    setMobileMenuOpen(false);
  };

  // DASHBOARD CARDS
  const cards = [
    { title: "Enquiries", count: counts.enquiries, icon: "📩" },
    { title: "Events", count: counts.events, icon: "📅" },
    { title: "Gallery Photos", count: counts.gallery, icon: "🖼️" },
    { title: "Courses", count: counts.courses, icon: "📚" },
    { title: "Internships", count: counts.internships, icon: "🎓" },
    { title: "Jobs", count: counts.jobs, icon: "💼" },
  ];

  // ENQUIRY SEARCH AND FILTER
  const filteredEnquiries = enquiries.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (item.name || "").toLowerCase().includes(searchText) ||
      (item.email || "").toLowerCase().includes(searchText) ||
      (item.phone || "").toLowerCase().includes(searchText) ||
      (item.service || "").toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "all" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // ENQUIRY STATUS STYLE
  const statusStyle = (status) => {
    const styles = {
      new: "bg-blue-100 text-blue-700",
      in_progress: "bg-yellow-100 text-yellow-700",
      completed: "bg-green-100 text-green-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking admin access...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden md:flex md:w-64 bg-[#0b1f3a] text-white flex-col md:min-h-screen shrink-0">
        <div className="p-6 border-b border-white/10">
          <h1 className="text-xl font-bold">R&V Associates</h1>
          <p className="text-gray-400 text-xs mt-1">Administration Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <p className="text-xs text-gray-400 uppercase tracking-wider px-3 mb-3">
            Main Menu
          </p>

          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleMenuSelect(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition ${
                activeMenu === item.name
                  ? "bg-[#c39d31] text-white shadow-lg"
                  : "text-gray-300 hover:bg-white/10"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium text-sm">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <p className="text-xs text-gray-400 mb-3">Logged in as</p>
          <p className="text-sm font-medium truncate mb-4">{email}</p>

          <button
            onClick={handleLogout}
            className="w-full bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white py-3 rounded-lg text-sm font-semibold transition"
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 min-w-0 w-full">
        {/* MOBILE HEADER */}
        <div className="md:hidden bg-[#0b1f3a] text-white p-4 flex justify-between items-center">
          <div>
            <h1 className="font-bold text-lg">R&V Associates</h1>
            <p className="text-xs text-gray-400">Administration Panel</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-1 rounded-lg bg-[#c39d31] px-3 py-2 text-xs font-semibold text-white"
            >
              <ArrowLeft size={15} />
              Website
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={
                mobileMenuOpen ? "Close navigation" : "Open navigation"
              }
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-lg hover:bg-white/10"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0b1f3a] text-white p-4 space-y-2">
            <p className="text-xs text-gray-400 uppercase tracking-wider px-3 mb-3">
              Main Menu
            </p>

            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleMenuSelect(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition ${
                  activeMenu === item.name
                    ? "bg-[#c39d31] text-white"
                    : "text-gray-300 hover:bg-white/10"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium">{item.name}</span>
              </button>
            ))}

            <div className="border-t border-white/10 pt-3 mt-3">
              <p className="text-xs text-gray-400 mb-2 truncate">
                Logged in as {email}
              </p>

              <button
                onClick={handleLogout}
                className="w-full bg-red-500/20 text-red-300 hover:bg-red-500 hover:text-white py-3 rounded-lg text-sm font-semibold transition"
              >
                ↪ Logout
              </button>
            </div>
          </div>
        )}

        {/* DESKTOP HEADER */}
        <header className="hidden md:flex bg-white shadow-sm px-6 py-5 justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-[#0b1f3a]">{activeMenu}</h2>

            <p className="text-sm text-gray-500">
              Ravindra Vaze & Associates / {activeMenu}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 rounded-lg bg-[#c39d31] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a98525]"
            >
              <ArrowLeft size={17} />
              Visit Website
            </button>

            <div className="w-10 h-10 rounded-full bg-[#0b1f3a] text-white flex items-center justify-center font-bold">
              A
            </div>

            <span className="text-sm font-medium text-gray-700">
              Administrator
            </span>
          </div>
        </header>
        {/* MOBILE PAGE TITLE */}
        <div className="md:hidden bg-white shadow-sm px-4 py-4">
          <h2 className="text-lg font-bold text-[#0b1f3a]">{activeMenu}</h2>

          <p className="text-xs text-gray-500 mt-1">
            Ravindra Vaze & Associates / {activeMenu}
          </p>
        </div>

        <main className="p-4 md:p-8">
          {/* DASHBOARD */}
          {activeMenu === "Dashboard" && (
            <>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-[#0b1f3a]">
                  Welcome, Admin!
                </h3>

                <p className="text-gray-500 mt-1">
                  Here's what's happening with your website.
                </p>
              </div>

              {/* DASHBOARD CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {cards.map((card) => (
                  <button
                    key={card.title}
                    onClick={() =>
                      setActiveMenu(
                        card.title === "Gallery Photos"
                          ? "Gallery"
                          : card.title,
                      )
                    }
                    className="text-left bg-white p-6 rounded-xl shadow-sm border-l-4 border-[#c39d31] hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-gray-500 text-sm">{card.title}</p>

                        <h3 className="text-3xl font-bold text-[#0b1f3a] mt-2">
                          {card.count}
                        </h3>
                      </div>

                      <span className="text-3xl">{card.icon}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* ADMIN STATUS */}
              <div className="mt-10 bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-[#0b1f3a]">
                  Admin Panel Status
                </h3>

                <p className="text-green-600 mt-3">
                  ✓ Authentication successful
                </p>

                <p className="text-green-600 mt-2">
                  ✓ Admin authorization verified
                </p>

                <p className="text-green-600 mt-2">
                  ✓ Supabase database connected
                </p>
              </div>
            </>
          )}

          {/* ENQUIRIES MANAGEMENT */}
          {activeMenu === "Enquiries" && (
            <div>
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-7">
                <div>
                  <h3 className="text-2xl font-bold text-[#0b1f3a]">
                    Customer Enquiries
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    Manage and respond to website enquiries.
                  </p>
                </div>

                <button
                  onClick={() => {
                    loadEnquiries();
                    loadCounts();
                  }}
                  className="flex items-center justify-center gap-2 bg-[#0b1f3a] text-white px-5 py-3 rounded-lg hover:bg-[#17365d]"
                >
                  <RefreshCw size={17} />
                  Refresh
                </button>
              </div>

              {/* SEARCH AND FILTER */}
              <div className="bg-white p-5 rounded-xl shadow-sm mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <Search
                    className="absolute left-3 top-3 text-gray-400"
                    size={19}
                  />

                  <input
                    type="text"
                    placeholder="Search name, email, phone, service..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full border rounded-lg pl-10 pr-4 py-3 outline-none focus:border-[#c39d31]"
                  />
                </div>

                <div className="relative">
                  <Filter
                    className="absolute left-3 top-3 text-gray-400"
                    size={19}
                  />

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full border rounded-lg pl-10 pr-4 py-3 outline-none focus:border-[#c39d31] bg-white"
                  >
                    <option value="all">All Enquiries</option>
                    <option value="new">New</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* ENQUIRY COUNT */}
              <div className="flex justify-between items-center mb-4">
                <p className="text-sm text-gray-600">
                  Showing <b>{filteredEnquiries.length}</b> of{" "}
                  <b>{enquiries.length}</b> enquiries
                </p>
              </div>

              {/* ENQUIRY TABLE */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                {enquiryLoading ? (
                  <div className="p-12 text-center text-gray-500">
                    Loading enquiries...
                  </div>
                ) : filteredEnquiries.length === 0 ? (
                  <div className="p-12 text-center">
                    <div className="text-5xl mb-4">📩</div>

                    <h3 className="font-bold text-xl text-[#0b1f3a]">
                      No Enquiries Found
                    </h3>

                    <p className="text-gray-500 mt-2">
                      No enquiries match your search or filter.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-[#0b1f3a] text-white">
                        <tr>
                          <th className="px-5 py-4">Customer</th>
                          <th className="px-5 py-4">Phone</th>
                          <th className="px-5 py-4">Service</th>
                          <th className="px-5 py-4">Date</th>
                          <th className="px-5 py-4">Status</th>
                          <th className="px-5 py-4">Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredEnquiries.map((item) => (
                          <tr
                            key={item.id}
                            className="border-b hover:bg-gray-50"
                          >
                            <td className="px-5 py-4">
                              <p className="font-semibold text-[#0b1f3a]">
                                {item.name}
                              </p>

                              <p className="text-xs text-gray-500 mt-1">
                                {item.email || "No email"}
                              </p>
                            </td>

                            <td className="px-5 py-4">
                              {item.phone || "Not provided"}
                            </td>

                            <td className="px-5 py-4">{item.service}</td>

                            <td className="px-5 py-4 whitespace-nowrap">
                              {item.created_at
                                ? new Date(item.created_at).toLocaleDateString(
                                    "en-IN",
                                  )
                                : "-"}
                            </td>

                            <td className="px-5 py-4">
                              <select
                                value={item.status || "new"}
                                onChange={(e) =>
                                  updateStatus(item.id, e.target.value)
                                }
                                className={`px-3 py-2 rounded-lg text-xs font-semibold border-0 outline-none ${statusStyle(item.status)}`}
                              >
                                <option value="new">New</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                              </select>
                            </td>

                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => setSelectedEnquiry(item)}
                                  title="View Details"
                                  className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                                >
                                  <Eye size={17} />
                                </button>

                                <button
                                  onClick={() =>
                                    openWhatsApp(item.phone, item.name)
                                  }
                                  title="WhatsApp Reply"
                                  className="p-2 rounded-lg bg-green-50 text-green-700 hover:bg-green-100"
                                >
                                  <MessageCircle size={17} />
                                </button>

                                <button
                                  onClick={() => deleteEnquiry(item.id)}
                                  title="Delete"
                                  className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                                >
                                  <Trash2 size={17} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* EVENTS MANAGEMENT */}
          {activeMenu === "Events" && <EventsManagement />}

          {/* GALLERY MANAGEMENT */}
          {activeMenu === "Gallery" && <GalleryManagement />}

          {/* INTERNSHIPS MANAGEMENT */}
          {activeMenu === "Internships" && <InternshipsManagement />}

          {/* COURSES MANAGEMENT */}
          {activeMenu === "Courses" && <CoursesManagement />}

          {/* JOBS MANAGEMENT */}
          {activeMenu === "Jobs" && <JobsManagement />}

          {/* OTHER MODULES */}
          {![
            "Dashboard",
            "Enquiries",
            "Events",
            "Gallery",
            "Internships",
            "Courses",
            "Jobs",
          ].includes(activeMenu) && (
            <div className="bg-white rounded-xl shadow-sm p-10 text-center">
              <div className="text-5xl mb-4">
                {menuItems.find((item) => item.name === activeMenu)?.icon}
              </div>

              <h3 className="text-2xl font-bold text-[#0b1f3a]">
                {activeMenu} Management
              </h3>

              <p className="text-gray-500 mt-3">
                Manage your website's {activeMenu.toLowerCase()} from here.
              </p>

              <div className="mt-6 inline-block bg-yellow-50 text-yellow-700 px-5 py-3 rounded-lg text-sm">
                This module is coming next.
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ENQUIRY DETAILS MODAL */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
            {/* MODAL HEADER */}
            <div className="bg-[#0b1f3a] text-white p-6 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Enquiry Details</h3>

                <p className="text-sm text-gray-300 mt-1">
                  Customer information
                </p>
              </div>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <X size={22} />
              </button>
            </div>

            {/* MODAL BODY */}
            <div className="p-6 space-y-5">
              <div>
                <p className="text-xs text-gray-500">Customer Name</p>

                <p className="font-bold text-lg text-[#0b1f3a]">
                  {selectedEnquiry.name}
                </p>
              </div>

              <div className="flex items-center gap-3 min-w-0">
                <Mail className="text-[#c39d31] shrink-0" size={20} />
                <span className="break-all">
                  {selectedEnquiry.email || "No email provided"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-[#c39d31] shrink-0" size={20} />
                <span>{selectedEnquiry.phone || "No phone provided"}</span>
              </div>

              <div>
                <p className="text-xs text-gray-500">Service Required</p>

                <p className="font-semibold mt-1">{selectedEnquiry.service}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Message</p>

                <p className="mt-2 bg-gray-50 p-4 rounded-lg whitespace-pre-wrap break-words">
                  {selectedEnquiry.message}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="text-[#c39d31] shrink-0" size={20} />

                <span>
                  {selectedEnquiry.created_at
                    ? new Date(selectedEnquiry.created_at).toLocaleString(
                        "en-IN",
                      )
                    : "-"}
                </span>
              </div>

              {/* UPDATE STATUS */}
              <div>
                <p className="text-xs text-gray-500 mb-2">Update Status</p>

                <select
                  value={selectedEnquiry.status || "new"}
                  onChange={(e) =>
                    updateStatus(selectedEnquiry.id, e.target.value)
                  }
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:border-[#c39d31]"
                >
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              {/* WHATSAPP */}
              <button
                onClick={() =>
                  openWhatsApp(selectedEnquiry.phone, selectedEnquiry.name)
                }
                className="w-full flex justify-center items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg"
              >
                <MessageCircle size={19} />
                Reply on WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
