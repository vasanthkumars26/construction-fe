// import { useEffect, useState, useMemo } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import { io } from "socket.io-client";

// // 🔹 Local API & Socket
// const BOOKINGS_API = "http://localhost:4000/api/enquiries";
// const SOCKET_URL = "http://localhost:4000";
// const socket = io(SOCKET_URL);

// const Bookings = () => {
//   const [requests, setRequests] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Filters
//   const [search, setSearch] = useState("");
//   const [statusTab, setStatusTab] = useState("All");
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");

//   /* 🔹 Fetch requests */
//   const fetchRequests = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(BOOKINGS_API);
//       setRequests(res.data);
//     } catch (err) {
//       console.error("Failed to fetch requests:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* 🔹 Initial fetch + socket */
//   useEffect(() => {
//     fetchRequests();

//     socket.on("request-created", fetchRequests);
//     socket.on("request-updated", fetchRequests);

//     return () => {
//       socket.off("request-created");
//       socket.off("request-updated");
//     };
//   }, []);

//   /* 🔹 Update status */
//   const updateStatus = async (id, newStatus) => {
//     setRequests((prev) =>
//       prev.map((r) => (r._id === id ? { ...r, status: newStatus } : r))
//     );

//     try {
//       await axios.put(`${BOOKINGS_API}/${id}`, { status: newStatus });
//     } catch (err) {
//       console.error("Failed to update status:", err);
//       fetchRequests();
//     }
//   };

//   /* 🔹 Filter + Search (SAFE) */
//   const filteredRequests = useMemo(() => {
//     return requests.filter((r) => {
//       const name = r.customerName?.toLowerCase() || "";
//       const phone = r.phone || "";
//       const service = r.serviceTitle?.toLowerCase() || "";
//       const query = search.toLowerCase();

//       const matchesSearch =
//         name.includes(query) ||
//         phone.includes(search) ||
//         service.includes(query);

//       const matchesStatus =
//         statusTab === "All" ? true : r.status === statusTab;

//       const requestDate = r.preferredDate
//         ? new Date(r.preferredDate)
//         : null;

//       const isAfterFrom = fromDate
//         ? requestDate >= new Date(fromDate)
//         : true;

//       const isBeforeTo = toDate
//         ? requestDate <= new Date(toDate)
//         : true;

//       return matchesSearch && matchesStatus && isAfterFrom && isBeforeTo;
//     });
//   }, [requests, search, statusTab, fromDate, toDate]);

//   /* 🔹 Metrics */
//   const metrics = useMemo(() => {
//     const total = requests.length;
//     const pending = requests.filter((r) => r.status === "New").length;
//     const completed = requests.filter((r) => r.status === "Completed").length;
//     return { total, pending, completed };
//   }, [requests]);

//   if (loading)
//     return <p className="text-center mt-10">Loading construction requests...</p>;

//   return (
//     <div className="py-6 px-4 max-w-7xl mx-auto">
//       <h1 className="text-2xl md:text-3xl font-bold mb-6">
//         Construction Service Requests
//       </h1>

//       {/* METRICS */}
//       <div className="flex flex-col md:flex-row gap-4 mb-6">
//         {[
//           { label: "Total Requests", value: metrics.total, bg: "bg-green-600" },
//           { label: "Pending", value: metrics.pending, bg: "bg-yellow-500" },
//           { label: "Completed", value: metrics.completed, bg: "bg-blue-600" },
//         ].map((metric) => (
//           <motion.div
//             key={metric.label}
//             className={`${metric.bg} text-white p-4 rounded-lg flex-1 text-center shadow`}
//             layout
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//           >
//             <p className="text-sm">{metric.label}</p>
//             <p className="text-xl font-bold">{metric.value}</p>
//           </motion.div>
//         ))}
//       </div>

//       {/* SEARCH + DATE */}
//       <div className="grid md:grid-cols-4 gap-4 mb-6">
//         <input
//           type="text"
//           placeholder="Search service / name / phone"
//           className="border p-2 rounded"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <input
//           type="date"
//           className="border p-2 rounded"
//           value={fromDate}
//           onChange={(e) => setFromDate(e.target.value)}
//         />
//         <input
//           type="date"
//           className="border p-2 rounded"
//           value={toDate}
//           onChange={(e) => setToDate(e.target.value)}
//         />
//       </div>

//       {/* STATUS TABS */}
//       <div className="flex gap-3 mb-6">
//         {["All", "New", "Completed"].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setStatusTab(tab)}
//             className={`px-4 py-2 rounded-full ${
//               statusTab === tab ? "bg-black text-white" : "bg-gray-200"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* MOBILE VIEW */}
//       <div className="lg:hidden space-y-4">
//         <AnimatePresence>
//           {filteredRequests.map((r) => (
//             <motion.div
//               key={r._id}
//               className="bg-white shadow rounded-lg p-4"
//             >
//               <div className="flex justify-between mb-2">
//                 <h3 className="font-semibold">{r.serviceTitle}</h3>
//                 <span className={`px-2 py-1 text-xs rounded text-white ${
//                   r.status === "New" ? "bg-yellow-500" : "bg-green-500"
//                 }`}>
//                   {r.status}
//                 </span>
//               </div>

//               <p>Name: {r.customerName}</p>
//               <p>Phone: {r.phone}</p>
//               <p>Date: {r.preferredDate}</p>
//               <p>Time: {r.preferredTime}</p>

//               {r.status !== "Completed" && (
//                 <button
//                   onClick={() => updateStatus(r._id, "Completed")}
//                   className="w-full mt-3 bg-green-600 text-white py-2 rounded"
//                 >
//                   Mark Completed
//                 </button>
//               )}
//             </motion.div>
//           ))}
//         </AnimatePresence>
//       </div>

//       {/* DESKTOP TABLE */}
//       <div className="hidden lg:block bg-white shadow rounded-xl overflow-x-auto">
//         <table className="w-full min-w-[900px]">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-4 text-left">Service</th>
//               <th>Name</th>
//               <th>Phone</th>
//               <th>Date</th>
//               <th>Time</th>
//               <th>Status</th>
//               <th>Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             <AnimatePresence>
//               {filteredRequests.map((r) => (
//                 <motion.tr key={r._id} className="border-t">
//                   <td className="p-4">{r.serviceTitle}</td>
//                   <td>{r.customerName}</td>
//                   <td>{r.phone}</td>
//                   <td>{r.preferredDate}</td>
//                   <td>{r.preferredTime}</td>
//                   <td>
//                     <span className={`px-3 py-1 rounded-full text-white text-sm ${
//                       r.status === "New" ? "bg-yellow-500" : "bg-green-500"
//                     }`}>
//                       {r.status}
//                     </span>
//                   </td>
//                   <td>
//                     {r.status !== "Completed" && (
//                       <button
//                         onClick={() => updateStatus(r._id, "Completed")}
//                         className="px-3 py-1 bg-green-600 text-white rounded"
//                       >
//                         Mark Completed
//                       </button>
//                     )}
//                   </td>
//                 </motion.tr>
//               ))}
//             </AnimatePresence>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Bookings;
import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { io } from "socket.io-client";

// 🔹 Local API & Socket
const BOOKINGS_API = "https://construction-be.onrender.com/api/enquiries";
const SOCKET_URL = "https://construction-be.onrender.com";
const socket = io(SOCKET_URL);

const Bookings = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState("");
  const [statusTab, setStatusTab] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  /* 🔹 Fetch bookings (only those with serviceTitle) */
  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await axios.get(BOOKINGS_API);
      // Only show bookings that were made via Services page
      const bookedServices = res.data.filter((r) => r.serviceTitle);
      setRequests(bookedServices);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  /* 🔹 Initial fetch + socket */
  useEffect(() => {
    fetchRequests();

    socket.on("request-created", fetchRequests);
    socket.on("request-updated", fetchRequests);

    return () => {
      socket.off("request-created");
      socket.off("request-updated");
    };
  }, []);

  /* 🔹 Update status */
  const updateStatus = async (id, newStatus) => {
    setRequests((prev) =>
      prev.map((r) => (r._id === id ? { ...r, status: newStatus } : r))
    );
    try {
      await axios.put(`${BOOKINGS_API}/${id}`, { status: newStatus });
    } catch (err) {
      console.error("Failed to update status:", err);
      fetchRequests();
    }
  };

  /* 🔹 Delete booking */
  const deleteBooking = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await axios.delete(`${BOOKINGS_API}/${id}`);
      setRequests((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      console.error("Failed to delete booking:", err);
      alert("Failed to delete booking.");
      fetchRequests();
    }
  };

  /* 🔹 Filter + Search */
  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const name = r.customerName?.toLowerCase() || "";
      const phone = r.phone || "";
      const service = r.serviceTitle?.toLowerCase() || "";
      const query = search.toLowerCase();

      const matchesSearch =
        name.includes(query) ||
        phone.includes(search) ||
        service.includes(query);

      const matchesStatus =
        statusTab === "All" ? true : r.status === statusTab;

      const requestDate = r.preferredDate ? new Date(r.preferredDate) : null;

      const isAfterFrom = fromDate ? requestDate >= new Date(fromDate) : true;
      const isBeforeTo = toDate ? requestDate <= new Date(toDate) : true;

      return matchesSearch && matchesStatus && isAfterFrom && isBeforeTo;
    });
  }, [requests, search, statusTab, fromDate, toDate]);

  /* 🔹 Metrics */
  const metrics = useMemo(() => {
    const total = requests.length;
    const pending = requests.filter((r) => r.status === "New").length;
    const completed = requests.filter((r) => r.status === "Completed").length;
    return { total, pending, completed };
  }, [requests]);

  if (loading) return <p className="text-center mt-10">Loading bookings...</p>;

  return (
    <div className="py-6 px-4 max-w-7xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Construction Service Bookings
      </h1>

      {/* METRICS */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {[
          { label: "Total Bookings", value: metrics.total, bg: "bg-green-600" },
          { label: "Pending", value: metrics.pending, bg: "bg-yellow-500" },
          { label: "Completed", value: metrics.completed, bg: "bg-blue-600" },
        ].map((metric) => (
          <motion.div
            key={metric.label}
            className={`${metric.bg} text-white p-4 rounded-lg flex-1 text-center shadow`}
            layout
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <p className="text-sm">{metric.label}</p>
            <p className="text-xl font-bold">{metric.value}</p>
          </motion.div>
        ))}
      </div>

      {/* SEARCH + DATE */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <input
          type="text"
          placeholder="Search service / name / phone"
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
        {["All", "New", "Completed"].map((tab) => (
          <button
            key={tab}
            onClick={() => setStatusTab(tab)}
            className={`px-4 py-2 rounded-full ${
              statusTab === tab ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* MOBILE VIEW */}
      <div className="lg:hidden space-y-4">
        <AnimatePresence>
          {filteredRequests.map((r) => (
            <motion.div
              key={r._id}
              className="bg-white shadow rounded-lg p-4"
            >
              <div className="flex justify-between mb-2">
                <h3 className="font-semibold">{r.serviceTitle}</h3>
                <span
                  className={`px-2 py-1 text-xs rounded text-white ${
                    r.status === "New" ? "bg-yellow-500" : "bg-green-500"
                  }`}
                >
                  {r.status}
                </span>
              </div>

              <p>Name: {r.customerName}</p>
              <p>Phone: {r.phone}</p>
              <p>Date: {r.preferredDate}</p>
              <p>Time: {r.preferredTime}</p>

              <div className="flex gap-2 mt-3">
                {r.status !== "Completed" && (
                  <button
                    onClick={() => updateStatus(r._id, "Completed")}
                    className="flex-1 bg-green-600 text-white py-2 rounded"
                  >
                    Mark Completed
                  </button>
                )}
                <button
                  onClick={() => deleteBooking(r._id)}
                  className="flex-1 bg-red-600 text-white py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden lg:block bg-white shadow rounded-xl overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Service</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <AnimatePresence>
              {filteredRequests.map((r) => (
                <motion.tr key={r._id} className="border-t">
                  <td className="p-4">{r.serviceTitle}</td>
                  <td>{r.customerName}</td>
                  <td>{r.phone}</td>
                  <td>{r.preferredDate}</td>
                  <td>{r.preferredTime}</td>
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${
                        r.status === "New" ? "bg-yellow-500" : "bg-green-500"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="flex justify-items-center gap-2">
                    {r.status !== "Completed" && (
                      <button
                        onClick={() => updateStatus(r._id, "Completed")}
                        className="px-3 py-1 bg-green-300 mt-2 text-black rounded"
                      >
                        Mark Completed
                      </button>
                    )}
                    <button
                      onClick={() => deleteBooking(r._id)}
                      className="px-3 py-1 mt-2  bg-red-300 text-black rounded"
                    >
                      Delete
                    </button>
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

export default Bookings;

