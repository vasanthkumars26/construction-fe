import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { io } from "socket.io-client";

const API = "https://construction-be.onrender.com/api/bookings";
const SOCKET_URL = "https://construction-be.onrender.com";
const socket = io(SOCKET_URL);

const Dashboard = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();

    socket.on("request-created", (newRequest) => {
      setRequests((prev) => [newRequest, ...prev]);
    });

    socket.on("request-updated", fetchRequests);

    return () => {
      socket.off("request-created");
      socket.off("request-updated");
    };
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axios.get(API);
      setRequests(res.data);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  /* ---------- METRICS ---------- */
  const totalRequests = requests.length;
  const newRequests = requests.filter(r => r.status === "New").length;

  const activeTypes = [
    ...new Set(requests.map(r => r.type)),
  ].length;

  const recentRequests = [...requests]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  if (loading)
    return <p className="text-center mt-10">Loading dashboard...</p>;

  const stats = [
    { title: "Total Enquiries", value: totalRequests, sub: "All time" },
    { title: "New Enquiries", value: newRequests, sub: "Awaiting action" },
    { title: "Project Types", value: activeTypes, sub: "Unique types" },
    { title: "Contact Requests", value: totalRequests, sub: "Total received" },
  ];

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Construction Dashboard</h1>

      {/* STATS */}
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-xl shadow border"
          >
            <p className="text-gray-500 text-sm">{s.title}</p>
            <h2 className="text-3xl font-bold mt-2">{s.value}</h2>
            <p className="text-xs text-gray-400 mt-1">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* RECENT REQUESTS */}
      <div className="bg-white rounded-xl shadow border">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold">Recent Enquiries</h2>
          <span className="text-sm text-gray-500">Live updates</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-4">Name</th>
                <th>Project Type</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentRequests.map((r) => (
                <tr key={r._id} className="border-t hover:bg-gray-50">
                  <td className="p-4 font-medium">{r.customerName}</td>
                  <td>{r.type}</td>
                  <td>{r.phone}</td>
                  <td>{r.email}</td>
                  <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        r.status === "New"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}

              {recentRequests.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-gray-400">
                    No enquiries yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
