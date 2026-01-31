// import { Outlet, Link } from "react-router-dom";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";

// const BASE_URL = "http://localhost:4000";

// const API_BOOKINGS = `${BASE_URL}/api/bookings`;
// const API_ORDERS = `${BASE_URL}/api/orders`;
// const API_ENQUIRIES = `${BASE_URL}/api/enquiries`;

// const socket = io(BASE_URL);

// const AdminLayout = () => {
//   const [bookings, setBookings] = useState([]);
//   const [enquiries, setEnquiries] = useState([]);
//   const [ordersCount, setOrdersCount] = useState(0);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const fetchBookings = async () => {
//     const res = await axios.get(API_BOOKINGS);
//     setBookings(res.data.filter((b) => b.status === "Pending"));
//   };

//   const fetchEnquiries = async () => {
//     const res = await axios.get(API_ENQUIRIES);
//     setEnquiries(res.data.filter((e) => e.status === "New"));
//   };

//   const fetchOrders = async () => {
//     const res = await axios.get(API_ORDERS);
//     setOrdersCount(res.data.length);
//   };

//   const fetchAll = async () => {
//     try {
//       await Promise.all([fetchBookings(), fetchEnquiries(), fetchOrders()]);
//     } catch (err) {
//       console.error("Notification fetch error:", err);
//     }
//   };

//   useEffect(() => {
//     fetchAll();

//     socket.on("booking-created", fetchAll);
//     socket.on("enquiry-created", fetchAll);
//     socket.on("order-created", fetchAll);
//     socket.on("request-updated", fetchAll);

//     return () => {
//       socket.off("booking-created");
//       socket.off("enquiry-created");
//       socket.off("order-created");
//       socket.off("request-updated");
//     };
//   }, []);

//   const clearNotifications = async () => {
//     try {
//       await Promise.all([
//         ...bookings.map((b) =>
//           axios.put(`${API_BOOKINGS}/${b._id}`, { status: "Seen" })
//         ),
//         ...enquiries.map((e) =>
//           axios.put(`${API_ENQUIRIES}/${e._id}`, { status: "Contacted" })
//         ),
//       ]);

//       fetchAll();
//       setShowDropdown(false);
//     } catch (err) {
//       console.error("Clear notifications error:", err);
//     }
//   };

//   const totalNotifications = bookings.length + enquiries.length;

//   return (
//     <div className="flex min-h-screen bg-gray-100 relative">
//       {sidebarOpen && (
//         <div
//           onClick={() => setSidebarOpen(false)}
//           className="fixed inset-0 bg-black/40 z-40 lg:hidden"
//         />
//       )}

//       <aside
//         className={`fixed lg:static top-0 left-0 z-50 h-full w-64 bg-white shadow p-6
//         transform transition-transform duration-300
//         ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
//       >
//         <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>

//         <nav className="flex flex-col gap-4">
//           <Link to="/admin" onClick={() => setSidebarOpen(false)}>Dashboard</Link>
//           <Link to="/admin/services" onClick={() => setSidebarOpen(false)}>Services</Link>
//           <Link to="/admin/bookings" onClick={() => setSidebarOpen(false)}>
//             Requests {bookings.length > 0 && <span className="ml-2 bg-red-500 text-white text-xs px-2 rounded-full">{bookings.length}</span>}
//           </Link>
//           <Link to="/admin/enquiries" onClick={() => setSidebarOpen(false)}>
//             Enquiries {enquiries.length > 0 && <span className="ml-2 bg-blue-600 text-white text-xs px-2 rounded-full">{enquiries.length}</span>}
//           </Link>
//           <Link to="/admin/orders" onClick={() => setSidebarOpen(false)}>
//             Orders {ordersCount > 0 && <span className="ml-2 bg-green-600 text-white text-xs px-2 rounded-full">{ordersCount}</span>}
//           </Link>
//         </nav>
//       </aside>

//       <div className="flex-1 flex flex-col">
//         <div className="flex items-center justify-between bg-white shadow px-4 py-3 lg:px-6">
//           <div className="flex items-center gap-3">
//             <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-2xl">☰</button>
//             <h1 className="text-xl lg:text-3xl font-bold">Admin Dashboard</h1>
//           </div>

//           <div className="relative">
//             <button
//               onClick={() => setShowDropdown(!showDropdown)}
//               className="relative p-2 rounded-full bg-gray-200 hover:bg-gray-300"
//             >
//               🔔
//               {totalNotifications > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
//                   {totalNotifications}
//                 </span>
//               )}
//             </button>

//             {showDropdown && (
//               <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg rounded-lg z-50">
//                 {totalNotifications > 0 ? (
//                   <>
//                     <div className="flex justify-between items-center p-3 border-b">
//                       <span className="font-semibold">Notifications</span>
//                       <button onClick={clearNotifications} className="text-sm text-blue-500">Clear All</button>
//                     </div>
//                     <div className="max-h-64 overflow-y-auto">
//                       {bookings.map((b) => (
//                         <div key={b._id} className="p-3 border-b">
//                           <p className="font-semibold">{b.customerName}</p>
//                           <p className="text-sm">{b.serviceTitle}</p>
//                         </div>
//                       ))}
//                       {enquiries.map((e) => (
//                         <div key={e._id} className="p-3 border-b">
//                           <p className="font-semibold">{e.customerName}</p>
//                           <p className="text-sm">{e.serviceTitle}</p>
//                         </div>
//                       ))}

//                     </div>
//                   </>
//                 ) : (
//                   <p className="p-3 text-gray-500">No new notifications</p>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>

//         <main className="flex-1 p-4 lg:p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;

// import { Outlet, Link } from "react-router-dom";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";

// const BASE_URL = "http://localhost:4000";

// const API_BOOKINGS = `${BASE_URL}/api/bookings`;
// const API_ORDERS = `${BASE_URL}/api/orders`;
// const API_ENQUIRIES = `${BASE_URL}/api/enquiries`;

// // Connect to socket.io
// const socket = io(BASE_URL);

// const AdminLayout = () => {
//   const [bookings, setBookings] = useState([]);
//   const [enquiries, setEnquiries] = useState([]);
//   const [ordersCount, setOrdersCount] = useState(0);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   /* FETCH BOOKINGS */
//   const fetchBookings = async () => {
//     try {
//       const res = await axios.get(API_BOOKINGS);
//       setBookings(res.data.filter((b) => b.status === "Pending"));
//     } catch (err) {
//       console.error("Failed to fetch bookings:", err);
//     }
//   };

//   /* FETCH ENQUIRIES */
//   const fetchEnquiries = async () => {
//     try {
//       const res = await axios.get(API_ENQUIRIES);
//       setEnquiries(res.data.filter((e) => e.status === "New"));
//     } catch (err) {
//       console.error("Failed to fetch enquiries:", err);
//     }
//   };

//   /* FETCH ORDERS COUNT */
//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get(`${BASE_URL}/api/orders`);
//       setOrdersCount(res.data.length);
//     } catch (err) {
//       console.error("Failed to fetch orders:", err);
//     }
//   };

//   /* FETCH ALL NOTIFICATIONS */
//   const fetchAll = async () => {
//     await Promise.all([fetchBookings(), fetchEnquiries(), fetchOrders()]);
//   };

//   useEffect(() => {
//     fetchAll();

//     // Listen to socket.io events
//     socket.on("booking-created", fetchAll);
//     socket.on("enquiry-created", fetchAll);
//     socket.on("order-created", fetchAll);
//     socket.on("request-updated", fetchAll);

//     return () => {
//       socket.off("booking-created");
//       socket.off("enquiry-created");
//       socket.off("order-created");
//       socket.off("request-updated");
//     };
//   }, []);

//   /* CLEAR NOTIFICATIONS */
//   const clearNotifications = async () => {
//     try {
//       // Mark bookings as Seen
//       await Promise.all(
//         bookings.map((b) =>
//           axios.put(`${API_BOOKINGS}/${b._id}`, { status: "Seen" })
//         )
//       );

//       // Mark enquiries as Contacted
//       await Promise.all(
//         enquiries.map((e) =>
//           axios.put(`${API_ENQUIRIES}/${e._id}`, { status: "Contacted" })
//         )
//       );

//       fetchAll();
//       setShowDropdown(false);
//     } catch (err) {
//       console.error("Clear notifications error:", err);
//     }
//   };

//   const totalNotifications = bookings.length + enquiries.length;

//   return (
//     <div className="flex min-h-screen bg-gray-100 relative">
//       {/* Overlay for mobile sidebar */}
//       {sidebarOpen && (
//         <div
//           onClick={() => setSidebarOpen(false)}
//           className="fixed inset-0 bg-black/40 z-40 lg:hidden"
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={`fixed lg:static top-0 left-0 z-50 h-full w-64 bg-white shadow p-6
//           transform transition-transform duration-300
//           ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
//       >
//         <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>

//         <nav className="flex flex-col gap-4">
//           <Link to="/admin" onClick={() => setSidebarOpen(false)}>Dashboard</Link>
//           <Link to="/admin/services" onClick={() => setSidebarOpen(false)}>Services</Link>
//           <Link to="/admin/bookings" onClick={() => setSidebarOpen(false)}>
//             Requests {bookings.length > 0 && (
//               <span className="ml-2 bg-red-500 text-white text-xs px-2 rounded-full">{bookings.length}</span>
//             )}
//           </Link>
//           <Link to="/admin/enquiries" onClick={() => setSidebarOpen(false)}>
//             Enquiries {enquiries.length > 0 && (
//               <span className="ml-2 bg-blue-600 text-white text-xs px-2 rounded-full">{enquiries.length}</span>
//             )}
//           </Link>
//           <Link to="/admin/orders" onClick={() => setSidebarOpen(false)}>
//             Orders {ordersCount > 0 && (
//               <span className="ml-2 bg-green-600 text-white text-xs px-2 rounded-full">{ordersCount}</span>
//             )}
//           </Link>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <div className="flex-1 flex flex-col">
//         <div className="flex items-center justify-between bg-white shadow px-4 py-3 lg:px-6">
//           <div className="flex items-center gap-3">
//             <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-2xl">☰</button>
//             <h1 className="text-xl lg:text-3xl font-bold">Admin Dashboard</h1>
//           </div>

//           {/* Notifications */}
//           <div className="relative">
//             <button
//               onClick={() => setShowDropdown(!showDropdown)}
//               className="relative p-2 rounded-full bg-gray-200 hover:bg-gray-300"
//             >
//               🔔
//               {totalNotifications > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
//                   {totalNotifications}
//                 </span>
//               )}
//             </button>

//             {showDropdown && (
//               <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg rounded-lg z-50">
//                 {totalNotifications > 0 ? (
//                   <>
//                     <div className="flex justify-between items-center p-3 border-b">
//                       <span className="font-semibold">Notifications</span>
//                       <button onClick={clearNotifications} className="text-sm text-blue-500">Clear All</button>
//                     </div>

//                     <div className="max-h-64 overflow-y-auto">
//                       {/* Bookings */}
//                       {bookings.map((b) => (
//                         <div key={b._id} className="p-3 border-b">
//                           <p className="font-semibold">{b.customerName || "Unknown"}</p>
//                           <p className="text-sm">{b.serviceTitle || "No Service"}</p>
//                         </div>
//                       ))}

//                       {/* Enquiries */}
//                       {enquiries.map((e) => (
//                         <div key={e._id} className="p-3 border-b">
//                           <p className="font-semibold">{e.customerName || "Unknown"}</p>
//                           <p className="text-sm">{e.serviceTitle || "No Project Type"}</p>
//                         </div>
//                       ))}
//                     </div>
//                   </>
//                 ) : (
//                   <p className="p-3 text-gray-500">No new notifications</p>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>

//         <main className="flex-1 p-4 lg:p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;


import { Outlet, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const BASE_URL = "https://construction-be.onrender.com";

const API_BOOKINGS = `${BASE_URL}/api/bookings`;
const API_ORDERS = `${BASE_URL}/api/orders`;
const API_ENQUIRIES = `${BASE_URL}/api/enquiries`;

const socket = io(BASE_URL);

const AdminLayout = () => {
  const [bookings, setBookings] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [ordersCount, setOrdersCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch bookings
  const fetchBookings = async () => {
    try {
      const res = await axios.get(API_BOOKINGS);
      setBookings(res.data.filter((b) => b.status === "Pending"));
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    }
  };

  // Fetch enquiries
  const fetchEnquiries = async () => {
    try {
      const res = await axios.get(API_ENQUIRIES);
      setEnquiries(res.data.filter((e) => e.status === "New"));
    } catch (err) {
      console.error("Failed to fetch enquiries:", err);
    }
  };

  // Fetch orders count
  const fetchOrders = async () => {
    try {
      const res = await axios.get(API_ORDERS);
      setOrdersCount(res.data.length);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    }
  };

  const fetchAll = async () => {
    await Promise.all([fetchBookings(), fetchEnquiries(), fetchOrders()]);
  };

  // Socket listeners
  useEffect(() => {
    fetchAll();

    socket.on("booking-created", fetchAll);
    socket.on("enquiry-created", fetchAll);
    socket.on("order-created", fetchAll);
    socket.on("request-updated", fetchAll);

    return () => {
      socket.off("booking-created");
      socket.off("enquiry-created");
      socket.off("order-created");
      socket.off("request-updated");
    };
  }, []);

  // Clear notifications
  const clearNotifications = async () => {
    try {
      await Promise.all([
        ...bookings.map((b) =>
          axios.put(`${API_BOOKINGS}/${b._id}`, { status: "Seen" })
        ),
        ...enquiries.map((e) =>
          axios.put(`${API_ENQUIRIES}/${e._id}`, { status: "Contacted" })
        ),
      ]);
      fetchAll();
      setShowDropdown(false);
    } catch (err) {
      console.error("Clear notifications error:", err);
    }
  };

  const totalNotifications = bookings.length + enquiries.length;

  return (
    <div className="flex min-h-screen bg-gray-100 relative">
      {/* Sidebar overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 z-50 h-full w-64 bg-white shadow p-6
        transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav className="flex flex-col gap-4">
          <Link to="/admin" onClick={() => setSidebarOpen(false)}>Dashboard</Link>
          <Link to="/admin/services" onClick={() => setSidebarOpen(false)}>Services</Link>
          <Link to="/admin/requests" onClick={() => setSidebarOpen(false)}>
            Requests {bookings.length > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {bookings.length}
              </span>
            )}
          </Link>
          <Link to="/admin/enquiries" onClick={() => setSidebarOpen(false)}>
            Enquiries {enquiries.length > 0 && (
              <span className="ml-2 bg-blue-600 text-white text-xs px-2 rounded-full">
                {enquiries.length}
              </span>
            )}
          </Link>
          <Link to="/admin/revenue" onClick={() => setSidebarOpen(false)}>
            Revenue {ordersCount > 0 && (
              <span className="ml-2 bg-green-600 text-white text-xs px-2 rounded-full">
                {ordersCount}
              </span>
            )}
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between bg-white shadow px-4 py-3 lg:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-2xl">☰</button>
            <h1 className="text-xl lg:text-3xl font-bold">Admin Dashboard</h1>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="relative p-2 rounded-full bg-gray-200 hover:bg-gray-300"
            >
              🔔
              {totalNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {totalNotifications}
                </span>
              )}
            </button>

            {/* Dropdown */}
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-96 bg-white shadow-lg rounded-lg z-50">
                {totalNotifications > 0 ? (
                  <>
                    <div className="flex justify-between items-center p-3 border-b">
                      <span className="font-semibold">Notifications</span>
                      <button onClick={clearNotifications} className="text-sm text-blue-500">Clear All</button>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {bookings.map((b) => (
                        <div key={b._id} className="p-3 border-b">
                          <p className="font-semibold">{b.customerName}</p>
                          <p className="text-sm text-gray-600">{b.serviceTitle}</p>
                        </div>
                      ))}
                      {enquiries.map((e) => (
                        <div key={e._id} className="p-3 border-b">
                          <p className="font-semibold">{e.customerName}</p>
                          <p className="text-sm text-gray-600">{e.email || "Not Provided"}</p>
                          <p className="text-sm text-gray-600">{e.type}</p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="p-3 text-gray-500">No new notifications</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
