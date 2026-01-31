import { motion } from "framer-motion";
import { useState } from "react";
import axios from "axios";

const API = "https://construction-be.onrender.com/api/bookings";

const Contact = () => {
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    type: "General Enquiry",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit enquiry
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    // Validate required fields
    if (!formData.customerName || !formData.phone) {
      alert("Please provide your name and phone number.");
      setLoading(false);
      return;
    }

    try {
      await axios.post(API, {
        customerName: formData.customerName,
        email: formData.email || "Not Provided",
        phone: formData.phone,
        type: formData.type,
        message: formData.message || "No message",
        status: "New",
      });

      setSuccess("Your enquiry has been submitted successfully!");
      setFormData({
        customerName: "",
        email: "",
        phone: "",
        type: "General Enquiry",
        message: "",
      });
    } catch (err) {
      console.error("Enquiry create error:", err.response?.data || err);
      alert(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto px-6"
      >
        <div className="bg-white rounded-3xl shadow-xl p-10 md:p-14">
          <h2 className="text-4xl font-bold text-center mb-4">
            Contact Us / Enquiries
          </h2>
          <p className="text-center text-gray-500 mb-12">
            Submit your construction project enquiries, requests, or partnership questions.
          </p>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name *
              </label>
              <input
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                type="text"
                placeholder="John Doe"
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                placeholder="john@example.com"
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Phone Number *
              </label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {/* Construction Project Type */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Project Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option>General Enquiry</option>
                <option>Residential Project</option>
                <option>Commercial Project</option>
                <option>Industrial Project</option>
                <option>Franchise / Partnership</option>
              </select>
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Please describe your project requirements..."
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Submit */}
            <div className="md:col-span-2 flex items-center gap-4">
              <button
                type="submit"
                disabled={loading}
                className="px-10 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-full text-lg font-semibold transition disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit Enquiry"}
              </button>

              {success && (
                <span className="text-green-600 font-medium">{success}</span>
              )}
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
