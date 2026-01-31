// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { FaDoorClosed, FaTrash } from "react-icons/fa6";

// const API = "http://localhost:4000/api/enquiries";

// const statusStyles = {
//   New: "bg-blue-100 text-blue-700",
//   Contacted: "bg-yellow-100 text-yellow-700",
//   Closed: "bg-green-100 text-green-700",
// };

// const AdminEnquiries = () => {
//   const navigate = useNavigate();
//   const [enquiries, setEnquiries] = useState([]);
//   const [selected, setSelected] = useState(null);
//   const [replyMessage, setReplyMessage] = useState("");

//   /* FETCH ENQUIRIES */
//   const fetchEnquiries = async () => {
//     try {
//       const res = await axios.get(API);
//       setEnquiries(res.data);
//     } catch (err) {
//       console.error("Failed to fetch enquiries:", err);
//     }
//   };

//   /* UPDATE STATUS */
//   const updateStatus = async (id, status) => {
//     try {
//       await axios.put(`${API}/${id}`, { status });
//       fetchEnquiries();
//     } catch (err) {
//       console.error("Failed to update status:", err);
//     }
//   };

//   /* DELETE ENQUIRY */
//   const deleteEnquiry = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this enquiry?")) return;
//     try {
//       await axios.delete(`${API}/${id}`);
//       fetchEnquiries();
//       if (selected?._id === id) setSelected(null);
//     } catch (err) {
//       console.error("Failed to delete enquiry:", err);
//       alert("Failed to delete enquiry");
//     }
//   };

//   /* SEND REPLY */
//   const handleReply = async () => {
//     if (!replyMessage) return;
//     try {
//       console.log("Email sent to:", selected.email, { message: replyMessage });
//       await updateStatus(selected._id, "Contacted");
//       setReplyMessage("");
//       setSelected(null);
//       alert("Reply sent successfully!");
//     } catch (err) {
//       console.error("Failed to send email:", err);
//       alert("Failed to send email.");
//     }
//   };

//   useEffect(() => {
//     fetchEnquiries();
//   }, []);

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1
//           onClick={() => navigate("/admin")}
//           className="bg-slate-300 mt-3 hover:text-blue-600 cursor-pointer hover:underline w-fit px-3 rounded-xl py-1 flex items-center m-3"
//         >
//           <FaDoorClosed /> BACK
//         </h1>
//       </div>

//       <h2 className="text-3xl font-bold text-center m-3">
//         Client Construction Enquiries
//       </h2>

//       {/* DESKTOP TABLE */}
//       <div className="hidden lg:block bg-white rounded-2xl shadow overflow-hidden mx-auto justify-items-center">
//         <table className="w-[75%] text-sm">
//           <thead className="bg-gray-100 text-left">
//             <tr>
//               <th className="p-4">Client</th>
//               <th>Email</th>
//               <th>Project Type</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {enquiries.map((e) => (
//               <tr key={e._id} className="border-t hover:bg-gray-50">
//                 <td className="p-4 font-medium">{e.customerName}</td>
//                 <td>{e.email}</td>
//                 <td>{e.serviceTitle}</td>
//                 <td>
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[e.status]}`}
//                   >
//                     {e.status}
//                   </span>
//                 </td>
//                 <td className="flex gap-3 py-4">
//                   <button
//                     onClick={() => setSelected(e)}
//                     className="text-blue-600 hover:underline"
//                   >
//                     View / Reply
//                   </button>
//                   <button
//                     onClick={() => updateStatus(e._id, "Contacted")}
//                     className="text-yellow-600 hover:underline"
//                   >
//                     Contacted
//                   </button>
//                   <button
//                     onClick={() => updateStatus(e._id, "Closed")}
//                     className="text-green-600 hover:underline"
//                   >
//                     Close
//                   </button>
//                   <button
//                     onClick={() => deleteEnquiry(e._id)}
//                     className="text-red-600 hover:underline flex items-center gap-1"
//                   >
//                     <FaTrash /> Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* MOBILE CARDS */}
//       <div className="grid gap-4 lg:hidden">
//         {enquiries.map((e) => (
//           <div key={e._id} className="bg-white rounded-xl shadow p-5 space-y-2">
//             <div className="flex justify-between items-center">
//               <h3 className="font-semibold">{e.customerName}</h3>
//               <span
//                 className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[e.status]}`}
//               >
//                 {e.status}
//               </span>
//             </div>

//             <p className="text-sm text-gray-600">{e.email}</p>
//             <p className="text-sm">{e.serviceTitle}</p>

//             <div className="flex gap-4 pt-3 text-sm">
//               <button
//                 onClick={() => setSelected(e)}
//                 className="text-blue-600"
//               >
//                 View / Reply
//               </button>
//               <button
//                 onClick={() => updateStatus(e._id, "Contacted")}
//                 className="text-yellow-600"
//               >
//                 Contacted
//               </button>
//               <button
//                 onClick={() => updateStatus(e._id, "Closed")}
//                 className="text-green-600"
//               >
//                 Close
//               </button>
//               <button
//                 onClick={() => deleteEnquiry(e._id)}
//                 className="text-red-600 flex items-center gap-1"
//               >
//                 <FaTrash /> Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* VIEW & REPLY MODAL */}
//       {selected && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl p-6 md:p-8 max-w-lg w-full shadow-xl">
//             <h3 className="text-xl font-bold mb-1">{selected.customerName}</h3>
//             <p className="text-sm text-gray-500 mb-4">{selected.email}</p>
//             <p className="mb-4 text-gray-700">{selected.message}</p>

//             <textarea
//               rows="4"
//               placeholder="Type your reply to the client..."
//               className="w-full border rounded-xl p-3 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
//               value={replyMessage}
//               onChange={(e) => setReplyMessage(e.target.value)}
//             />

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setSelected(null)}
//                 className="px-4 py-2 border rounded-lg"
//               >
//                 Close
//               </button>
//               <button
//                 onClick={handleReply}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg"
//               >
//                 Send Reply
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminEnquiries;
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { FaDoorClosed } from "react-icons/fa6";

// const API = "http://localhost:4000/api/enquiries";

// const statusStyles = {
//   New: "bg-blue-100 text-blue-700",
//   Contacted: "bg-yellow-100 text-yellow-700",
//   Closed: "bg-green-100 text-green-700",
// };

// const AdminEnquiries = () => {
//   const navigate = useNavigate();
//   const [enquiries, setEnquiries] = useState([]);
//   const [selected, setSelected] = useState(null);
//   const [replyMessage, setReplyMessage] = useState("");

//   // Fetch enquiries
//   const fetchEnquiries = async () => {
//     try {
//       const res = await axios.get(API);
//       setEnquiries(res.data);
//     } catch (err) {
//       console.error("Failed to fetch enquiries:", err);
//     }
//   };

//   // Update status
//   const updateStatus = async (id, status) => {
//     try {
//       await axios.put(`${API}/${id}`, { status });
//       fetchEnquiries();
//     } catch (err) {
//       console.error("Failed to update status:", err);
//     }
//   };

//   // Delete enquiry
//   const deleteEnquiry = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this enquiry?")) return;
//     try {
//       await axios.delete(`${API}/${id}`);
//       fetchEnquiries();
//     } catch (err) {
//       console.error("Failed to delete enquiry:", err);
//       alert("Failed to delete enquiry.");
//     }
//   };

//   // Dummy email sender
//   const sendEmail = async ({ to, subject, message }) => {
//     console.log("Email sent to:", to, { subject, message });
//     // Replace with your backend nodemailer API call
//   };

//   // Handle reply
//   const handleReply = async () => {
//     if (!replyMessage) return;
//     try {
//       await sendEmail({
//         to: selected.email,
//         subject: "Response to Your Construction Enquiry",
//         message: replyMessage,
//       });
//       await updateStatus(selected._id, "Contacted");
//       setReplyMessage("");
//       setSelected(null);
//       alert("Reply sent successfully!");
//     } catch (err) {
//       console.error("Failed to send email:", err);
//       alert("Failed to send email.");
//     }
//   };

//   useEffect(() => {
//     fetchEnquiries();
//   }, []);

//   return (
//     <div className="space-y-6">
//       {/* BACK Button */}
//       <div>
//         <h1
//           onClick={() => navigate("/admin")}
//           className="bg-slate-300 mt-3 hover:text-blue-600 cursor-pointer hover:underline w-fit px-3 rounded-xl py-1 flex items-center m-3"
//         >
//           <FaDoorClosed /> BACK
//         </h1>
//       </div>

//       <h2 className="text-3xl font-bold text-center m-3">Client Enquiries</h2>

//       {/* Desktop Table */}
//       <div className="hidden lg:block bg-white rounded-2xl shadow overflow-hidden mx-auto justify-items-center">
//         <table className="w-[90%] text-sm">
//           <thead className="bg-gray-100 text-left">
//             <tr>
//               <th className="p-4">Customer</th>
//               <th>Email</th>
//               <th>Project Type</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {enquiries.map((e) => (
//               <tr key={e._id} className="border-t hover:bg-gray-50">
//                 <td className="p-4 font-medium">{e.customerName}</td>
//                 <td>{e.email || "Not Provided"}</td>
//                 <td>{e.type}</td>
//                 <td>
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[e.status]}`}
//                   >
//                     {e.status}
//                   </span>
//                 </td>
//                 <td className="flex gap-3 py-4">
//                   <button
//                     onClick={() => setSelected(e)}
//                     className="text-blue-600 hover:underline"
//                   >
//                     View / Reply
//                   </button>
//                   <button
//                     onClick={() => updateStatus(e._id, "Contacted")}
//                     className="text-yellow-600 hover:underline"
//                   >
//                     Contacted
//                   </button>
//                   <button
//                     onClick={() => updateStatus(e._id, "Closed")}
//                     className="text-green-600 hover:underline"
//                   >
//                     Close
//                   </button>
//                   <button
//                     onClick={() => deleteEnquiry(e._id)}
//                     className="text-red-600 hover:underline"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Mobile Cards */}
//       <div className="grid gap-4 lg:hidden">
//         {enquiries.map((e) => (
//           <div key={e._id} className="bg-white rounded-xl shadow p-5 space-y-2">
//             <div className="flex justify-between items-center">
//               <h3 className="font-semibold">{e.customerName}</h3>
//               <span
//                 className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[e.status]}`}
//               >
//                 {e.status}
//               </span>
//             </div>
//             <p className="text-sm text-gray-600">{e.email || "Not Provided"}</p>
//             <p className="text-sm">{e.type}</p>
//             <p className="text-sm text-gray-700">{e.message}</p>
//             <div className="flex gap-4 pt-3 text-sm flex-wrap">
//               <button
//                 onClick={() => setSelected(e)}
//                 className="text-blue-600"
//               >
//                 View / Reply
//               </button>
//               <button
//                 onClick={() => updateStatus(e._id, "Contacted")}
//                 className="text-yellow-600"
//               >
//                 Contacted
//               </button>
//               <button
//                 onClick={() => updateStatus(e._id, "Closed")}
//                 className="text-green-600"
//               >
//                 Close
//               </button>
//               <button
//                 onClick={() => deleteEnquiry(e._id)}
//                 className="text-red-600"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* View & Reply Modal */}
//       {selected && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl p-6 md:p-8 max-w-lg w-full shadow-xl">
//             <h3 className="text-xl font-bold mb-1">{selected.customerName}</h3>
//             <p className="text-sm text-gray-500 mb-2">{selected.email || "Not Provided"}</p>
//             <p className="mb-4 text-gray-700">{selected.message}</p>

//             <textarea
//               rows="4"
//               placeholder="Type your reply to the client..."
//               className="w-full border rounded-xl p-3 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
//               value={replyMessage}
//               onChange={(e) => setReplyMessage(e.target.value)}
//             />

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setSelected(null)}
//                 className="px-4 py-2 border rounded-lg"
//               >
//                 Close
//               </button>
//               <button
//                 onClick={handleReply}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg"
//               >
//                 Send Reply
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminEnquiries;
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaDoorClosed } from "react-icons/fa6";

// Dummy sendEmail function (replace with your backend call)
const sendEmail = async ({ to, subject, message }) => {
  console.log("Email sent to:", to, { subject, message });
};

const API = "https://construction-be.onrender.com/api/bookings";

const statusStyles = {
  New: "bg-blue-100 text-blue-700",
  Contacted: "bg-yellow-100 text-yellow-700",
  Closed: "bg-green-100 text-green-700",
};

const AdminEnquiries = () => {
  const navigate = useNavigate();
  const [enquiries, setEnquiries] = useState([]);
  const [selected, setSelected] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");

  // Fetch all enquiries
  const fetchEnquiries = async () => {
    try {
      const res = await axios.get(API);
      setEnquiries(res.data);
    } catch (err) {
      console.error("Failed to fetch enquiries:", err);
    }
  };

  // Update enquiry status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/${id}`, { status });
      fetchEnquiries();
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  // Delete enquiry
  const deleteEnquiry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      setEnquiries((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      console.error("Failed to delete enquiry:", err);
      alert("Failed to delete enquiry.");
    }
  };

  // Reply to enquiry
  const handleReply = async () => {
    if (!replyMessage) return;
    try {
      await sendEmail({
        to: selected.email,
        subject: "Response to Your Construction Enquiry",
        message: replyMessage,
      });
      await updateStatus(selected._id, "Contacted");
      setReplyMessage("");
      setSelected(null);
      alert("Reply sent successfully!");
    } catch (err) {
      console.error("Failed to send email:", err);
      alert("Failed to send email.");
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div>
        <h1
          onClick={() => navigate("/admin")}
          className="bg-slate-300 mt-3 hover:text-blue-600 cursor-pointer hover:underline w-fit px-3 rounded-xl py-1 flex items-center m-3"
        >
          <FaDoorClosed /> BACK
        </h1>
      </div>

      <h2 className="text-3xl font-bold text-center m-3">
        Client Construction Enquiries
      </h2>

      {/* Desktop table */}
      <div className="hidden lg:block bg-white rounded-2xl shadow flex items-center justify-center">
        <table className="w-[85%] text-sm lg:ml-20">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-4">Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Project Type</th>
              <th>Message</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map((e) => (
              <tr key={e._id} className="border-t hover:bg-gray-50">
                <td className="p-4 font-medium">{e.customerName}</td>
                <td>{e.email}</td>
                <td>{e.phone}</td>
                <td>{e.type}</td>
                <td>{e.message}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[e.status]}`}
                  >
                    {e.status}
                  </span>
                </td>
                <td className="flex items-center justify-left gap-2 py-2 flex-wrap">
                  <button
                    onClick={() => setSelected(e)}
                    className="text-blue-600 hover:underline"
                  >
                    View / Reply
                  </button>
                  <button
                    onClick={() => updateStatus(e._id, "Contacted")}
                    className="text-yellow-600 hover:underline"
                  >
                    Contacted
                  </button>
                  <button
                    onClick={() => updateStatus(e._id, "Closed")}
                    className="text-green-600 hover:underline"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => deleteEnquiry(e._id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="grid gap-4 lg:hidden">
        {enquiries.map((e) => (
          <div key={e._id} className="bg-white rounded-xl shadow p-5 space-y-2">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{e.customerName}</h3>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[e.status]}`}
              >
                {e.status}
              </span>
            </div>

            <p className="text-sm text-gray-600">Email: {e.email}</p>
            <p className="text-sm text-gray-600">Phone: {e.phone}</p>
            <p className="text-sm">Project Type: {e.type}</p>
            <p className="text-sm">Message: {e.message}</p>

            <div className="flex gap-2 pt-3 flex-wrap text-sm">
              <button
                onClick={() => setSelected(e)}
                className="text-blue-600"
              >
                View / Reply
              </button>
              <button
                onClick={() => updateStatus(e._id, "Contacted")}
                className="text-yellow-600"
              >
                Contacted
              </button>
              <button
                onClick={() => updateStatus(e._id, "Closed")}
                className="text-green-600"
              >
                Close
              </button>
              <button
                onClick={() => deleteEnquiry(e._id)}
                className="text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reply modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-lg w-full shadow-xl">
            <h3 className="text-xl font-bold mb-1">{selected.customerName}</h3>
            <p className="text-sm text-gray-500 mb-2">Email: {selected.email}</p>
            <p className="text-sm text-gray-500 mb-2">Phone: {selected.phone}</p>
            <p className="text-gray-700 mb-4">{selected.message}</p>

            <textarea
              rows="4"
              placeholder="Type your reply..."
              className="w-full border rounded-xl p-3 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
              value={replyMessage}
              onChange={(e) => setReplyMessage(e.target.value)}
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 border rounded-lg"
              >
                Close
              </button>
              <button
                onClick={handleReply}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
                Send Reply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEnquiries;
