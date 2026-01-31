import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { io } from "socket.io-client";

const API = `${import.meta.env.VITE_API_URL}/api/project-requests`;
const SOCKET_URL = import.meta.env.VITE_API_URL;

const socket = io(SOCKET_URL);

const ProjectRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔎 Filters
  const [search, setSearch] = useState("");
  const [statusTab, setStatusTab] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  /* FETCH REQUESTS */
  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setRequests(res.data);
    } catch (err) {
      console.error("Failed to fetch project requests:", err);
    } finally {
      setLoading(false);
    }
  };

  /* SOCKET */
  useEffect(() => {
    fetchRequests();
    socket.on("project-request-created", fetchRequests);
    socket.on("project-request-updated", fetchRequests);

    return () => {
      socket.off("project-request-created");
      socket.off("project-request-updated");
    };
  }, []);

  /* UPDATE STATUS */
  const updateStatus = async (id, newStatus) => {
    setRequests((prev) =>
      prev.map((r) => (r._id === id ? { ...r, status: newStatus } : r))
    );

    try {
      await axios.put(`${API}/${id}`, { status: newStatus });
    } catch (err) {
      console.error("Update failed:", err);
      fetchRequests();
    }
  };

  /* FILTER */
  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const matchesSearch =
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.phone.includes(search) ||
        r.projectType.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = statusTab === "All" ? true : r.status === statusTab;

      const reqDate = new Date(r.createdAt);
      const isAfterFrom = fromDate ? reqDate >= new Date(fromDate) : true;
      const isBeforeTo = toDate ? reqDate <= new Date(toDate) : true;

      return matchesSearch && matchesStatus && isAfterFrom && isBeforeTo;
    });
  }, [requests, search, statusTab, fromDate, toDate]);

  /* METRICS */
  const metrics = useMemo(() => {
    const total = requests.length;
    const pending = requests.filter((r) => r.status === "Pending").length;
    const completed = requests.filter((r) => r.status === "Completed").length;
    return { total, pending, completed };
  }, [requests]);

  if (loading)
    return <p className="text-center mt-10">Loading project requests...</p>;

  return (
    <div className="py-6 px-4 max-w-7xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Project Requests
      </h1>

      {/* 📊 METRICS */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {[
          { label: "Total Requests", value: metrics.total, bg: "bg-blue-600" },
          { label: "Pending", value: metrics.pending, bg: "bg-yellow-500" },
          { label: "Completed", value: metrics.completed, bg: "bg-green-600" },
        ].map((metric) => (
          <motion.div
            key={metric.label}
            className={`${metric.bg} text-white p-4 rounded-lg flex-1 text-center shadow`}
            layout
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <p className="text-sm font-medium">{metric.label}</p>
            <p className="text-xl font-bold">{metric.value}</p>
          </motion.div>
        ))}
      </div>

      {/* 🔍 FILTERS */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <input
          type="text"
          placeholder="Search name / phone / project type"
          className="border p-2 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </div>

      {/* STATUS TABS */}
      <div className="flex gap-3 mb-6">
        {["All", "Pending", "Completed"].map((tab) => (
          <button
            key={tab}
            onClick={() => setStatusTab(tab)}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              statusTab === tab ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 📱 MOBILE */}
      <div className="lg:hidden space-y-4">
        <AnimatePresence>
          {filteredRequests.map((r) => (
            <motion.div
              key={r._id}
              className="bg-white shadow rounded-lg p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex justify-between mb-2">
                <h3 className="font-semibold">{r.projectType}</h3>
                <span
                  className={`px-2 py-1 text-xs rounded text-white ${
                    r.status === "Pending"
                      ? "bg-yellow-500"
                      : "bg-green-600"
                  }`}
                >
                  {r.status}
                </span>
              </div>
              <p>Name: {r.name}</p>
              <p>Phone: {r.phone}</p>
              <p>Location: {r.location}</p>
              <p>Budget: {r.budget || "Not specified"}</p>

              {r.status !== "Completed" && (
                <button
                  onClick={() => updateStatus(r._id, "Completed")}
                  className="w-full mt-3 bg-green-600 text-white py-2 rounded"
                >
                  Mark Completed
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 🖥 DESKTOP TABLE */}
      <div className="hidden lg:block bg-white shadow rounded-xl overflow-x-auto">
        <table className="w-full min-w-[1000px]">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Project Type</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Location</th>
              <th>Budget</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filteredRequests.map((r) => (
                <motion.tr
                  key={r._id}
                  className="border-t"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <td className="p-4">{r.projectType}</td>
                  <td>{r.name}</td>
                  <td>{r.phone}</td>
                  <td>{r.location}</td>
                  <td>{r.budget || "-"}</td>
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${
                        r.status === "Pending"
                          ? "bg-yellow-500"
                          : "bg-green-600"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td>
                    {r.status !== "Completed" && (
                      <button
                        onClick={() => updateStatus(r._id, "Completed")}
                        className="px-3 py-1 bg-green-600 text-white rounded"
                      >
                        Mark Completed
                      </button>
                    )}
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectRequests;
