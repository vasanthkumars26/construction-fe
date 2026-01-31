import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { FaDoorClosed } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const API = "https://construction-be.onrender.com/api/requests";

const AdminRequests = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterDate, setFilterDate] = useState({ from: "", to: "" });
  const [expandedRequests, setExpandedRequests] = useState([]);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(API, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRequests(res.data);
    } catch (err) {
      console.error(err);
      alert("Access denied or failed to load requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateStatus = async (requestId, currentStatus) => {
    const nextStatus =
      currentStatus === "Pending" ? "In Progress" : "Completed";

    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `${API}/${requestId}`,
        { status: nextStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchRequests();
    } catch (err) {
      console.error(err);
      alert("Failed to update request status");
    }
  };

  // 🔍 Filters
  const filteredRequests = requests.filter((r) => {
    const matchesSearch =
      r.name?.toLowerCase().includes(search.toLowerCase()) ||
      r._id?.includes(search);
    const requestDate = r.date ? new Date(r.date) : null;
    const fromDate = filterDate.from ? new Date(filterDate.from) : null;
    const toDate = filterDate.to ? new Date(filterDate.to) : null;
    const matchesDate =
      (!fromDate || (requestDate && requestDate >= fromDate)) &&
      (!toDate || (requestDate && requestDate <= toDate));
    return matchesSearch && matchesDate;
  });

  // ✅ Dashboard metrics
  const totalRequests = filteredRequests.length;
  const pendingRequests = filteredRequests.filter(r => r.status === "Pending").length;
  const completedRequests = filteredRequests.filter(r => r.status === "Completed").length;

  if (loading)
    return <p className="text-center mt-10">Loading requests...</p>;
  if (!requests.length)
    return <p className="text-center mt-10">No project requests found.</p>;

  const handleBack = () => {
    navigate("/admin");
  }

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      <div className="mb-6 text-sm">
        <h1 
          onClick={handleBack} 
          className="bg-slate-300 hover:text-blue-500 cursor-pointer hover:underline w-fit px-3 rounded-xl py-1 flex items-center"
        >
          <FaDoorClosed/> BACK
        </h1>
      </div>

      <h1 className="text-2xl lg:text-3xl font-bold mb-4">Project Requests</h1>

      {/* 🟢 Dashboard Metric Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-600 text-white p-4 rounded-xl shadow flex flex-col items-center justify-center">
          <p className="text-sm uppercase">Total Requests</p>
          <p className="text-xl font-bold">{totalRequests}</p>
        </div>
        <div className="bg-yellow-500 text-white p-4 rounded-xl shadow flex flex-col items-center justify-center">
          <p className="text-sm uppercase">Pending Requests</p>
          <p className="text-xl font-bold">{pendingRequests}</p>
        </div>
        <div className="bg-blue-500 text-white p-4 rounded-xl shadow flex flex-col items-center justify-center">
          <p className="text-sm uppercase">Completed Requests</p>
          <p className="text-xl font-bold">{completedRequests}</p>
        </div>
      </div>

      {/* 🔍 Filters */}
      <div className="flex flex-col md:flex-row md:items-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by name or Request ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full md:w-1/3"
        />
        <div className="flex gap-2 w-full md:w-auto">
          <input
            type="date"
            value={filterDate.from}
            onChange={(e) =>
              setFilterDate({ ...filterDate, from: e.target.value })
            }
            className="border p-2 rounded"
          />
          <input
            type="date"
            value={filterDate.to}
            onChange={(e) =>
              setFilterDate({ ...filterDate, to: e.target.value })
            }
            className="border p-2 rounded"
          />
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-6">
        {filteredRequests.map((req) => {
          const estimatedCost = req.estimatedCost || 0;

          return (
            <motion.div
              key={req._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white shadow rounded-xl p-4 lg:p-6"
            >
              {/* 🔹 Request Header */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 border-b pb-3">
                <div>
                  <p className="font-semibold">
                    Request ID: <span className="text-gray-500">{req._id}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    {req.name} • {req.phone} • {req.location}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm ${
                      req.status === "Pending"
                        ? "bg-yellow-500"
                        : req.status === "In Progress"
                        ? "bg-blue-500"
                        : "bg-green-600"
                    }`}
                  >
                    {req.status}
                  </span>

                  <p className="font-bold text-lg">₹{estimatedCost}</p>

                  {/* 🔄 Update Status */}
                  {req.status !== "Completed" && (
                    <button
                      onClick={() => updateStatus(req._id, req.status)}
                      className="px-3 py-1 rounded bg-green-600 text-white hover:bg-green-700 text-sm"
                    >
                      {req.status === "Pending"
                        ? "Start Project"
                        : "Mark Completed"}
                    </button>
                  )}

                  {/* 📦 Expand/Collapse */}
                  {req.projectDetails && (
                    <button
                      onClick={() => {
                        setExpandedRequests((prev) =>
                          prev.includes(req._id)
                            ? prev.filter((id) => id !== req._id)
                            : [...prev, req._id]
                        );
                      }}
                      className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-sm"
                    >
                      {expandedRequests.includes(req._id)
                        ? "Hide Details"
                        : "Show Details"}
                    </button>
                  )}
                </div>
              </div>

              {/* 🔹 Project Details */}
              <AnimatePresence>
                {expandedRequests.includes(req._id) && req.projectDetails && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-3 space-y-2 overflow-hidden"
                  >
                    <p className="text-sm text-gray-600">{req.projectDetails}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 🔹 Footer */}
              <div className="text-sm font-semibold mt-3">
                Estimated Cost: ₹{estimatedCost}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Requested on {req.createdAt ? new Date(req.createdAt).toLocaleString() : "—"}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminRequests;
