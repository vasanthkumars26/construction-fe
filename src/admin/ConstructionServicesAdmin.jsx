import { useEffect, useState } from "react";
import axios from "axios";

const API = "https://construction-be.onrender.com/api/services";
const BASE_URL = "https://construction-be.onrender.com";

const ConstructionServicesAdmin = () => {
  const [services, setServices] = useState([]);
  const [editId, setEditId] = useState(null);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: null,
    duration: "", // Estimated project duration
  });

  /* FETCH SERVICES */
  const fetchServices = async () => {
    try {
      const res = await axios.get(API);
      setServices(res.data);
    } catch (err) {
      console.error("Failed to fetch services:", err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  /* IMAGE PREVIEW */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setForm({ ...form, image: file });
    setPreview(URL.createObjectURL(file));
  };

  /* ADD / UPDATE */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("description", form.description);
    formData.append("duration", form.duration);
    if (form.image) formData.append("image", form.image);

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, formData);
      } else {
        await axios.post(API, formData);
      }
      setForm({ name: "", price: "", description: "", image: null, duration: "" });
      setEditId(null);
      setPreview(null);
      fetchServices();
    } catch (err) {
      console.error("Failed to save service:", err);
    }
  };

  /* EDIT */
  const handleEdit = (service) => {
    setEditId(service._id);
    setForm({
      name: service.name,
      price: service.price,
      description: service.description,
      duration: service.duration || "",
      image: null,
    });
    setPreview(service.image ? `${BASE_URL}${service.image}` : null);
  };

  /* DELETE */
  const handleDelete = async (id) => {
    if (confirm("Delete this construction service?")) {
      try {
        await axios.delete(`${API}/${id}`);
        fetchServices();
      } catch (err) {
        console.error("Failed to delete service:", err);
      }
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Manage Construction Services</h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow mb-10 space-y-4 max-w-xl"
      >
        <h2 className="text-xl font-semibold">
          {editId ? "Edit Service" : "Add New Service"}
        </h2>

        <input
          placeholder="Service / Project Name"
          required
          className="w-full border p-2 rounded"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Price / Estimated Cost (₹)"
          required
          className="w-full border p-2 rounded"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          placeholder="Estimated Duration (e.g., 3 months)"
          className="w-full border p-2 rounded"
          value={form.duration}
          onChange={(e) => setForm({ ...form, duration: e.target.value })}
        />

        <textarea
          placeholder="Description / Details"
          className="w-full border p-2 rounded"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        {/* IMAGE UPLOAD */}
        <input type="file" accept="image/*" onChange={handleImageChange} />

        {/* IMAGE PREVIEW */}
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="h-40 w-full object-cover rounded border"
          />
        )}

        <button className="bg-black text-white px-6 py-2 rounded">
          {editId ? "Update Service" : "Add Service"}
        </button>
      </form>

      {/* SERVICES LIST */}
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s) => (
          <div key={s._id} className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg">{s.name}</h3>
            <p className="text-gray-600">₹{s.price}</p>
            {s.duration && <p className="text-gray-500 text-sm">Duration: {s.duration}</p>}
            <p className="text-sm mt-1 text-gray-500">{s.description}</p>

            {s.image && (
              <img
                src={`${BASE_URL}${s.image}`}
                alt={s.name}
                className="h-32 w-full object-cover rounded mt-3"
              />
            )}

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => handleEdit(s)}
                className="border px-4 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(s._id)}
                className="border px-4 py-1 rounded text-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ConstructionServicesAdmin;
