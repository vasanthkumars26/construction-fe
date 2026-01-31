import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { motion } from "framer-motion";
import { auth } from "../config/firebase";
import ProjectCard from "../components/ProjectCard";

const ADMIN_UID = "bolVptdnp8WMFuvlpo46v1fgNro1";
const PROJECTS_API = import.meta.env.VITE_PROJECTS_API;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  const [form, setForm] = useState({
    title: "",
    location: "",
    budget: "",
    description: "",
    image: "",
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔐 Admin check
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setIsAdmin(user?.uid === ADMIN_UID);
    });
    return () => unsub();
  }, []);

  // Fetch projects
  const fetchProjects = async () => {
    try {
      const res = await fetch(PROJECTS_API);
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error("Fetch Projects Error:", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // File preview
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  // Add or update project
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("location", form.location);
      formData.append("budget", form.budget || 0);
      formData.append("description", form.description || "");
      if (file) formData.append("image", file);
      else formData.append("imageUrl", form.image);

      const url = editId ? `${PROJECTS_API}/${editId}` : PROJECTS_API;
      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, { method, body: formData });
      if (!res.ok) throw new Error("Failed to save project");

      setForm({ title: "", location: "", budget: "", description: "", image: "" });
      setFile(null);
      setPreview("");
      setEditId(null);
      fetchProjects();
    } catch (err) {
      console.error(err);
      alert("Failed to save project. Check backend logs.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (p) => {
    setForm({
      title: p.title,
      location: p.location,
      budget: p.budget || "",
      description: p.description || "",
      image: p.image || "",
    });
    setPreview(p.image || "");
    setEditId(p._id);
    setFile(null);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await fetch(`${PROJECTS_API}/${id}`, { method: "DELETE" });
      fetchProjects();
    } catch (err) {
      console.error("Delete Error:", err);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="py-16 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-center mb-8">Our Construction Projects</h2>

      {/* Admin Form */}
      {isAdmin && (
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white shadow-lg p-6 rounded-xl max-w-xl mx-auto mb-12 space-y-4"
          onSubmit={handleSubmit}
        >
          <h3 className="text-xl font-semibold text-center">
            {editId ? "Edit Project" : "Add New Project"}
          </h3>

          <input
            type="text"
            placeholder="Project Title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Project Location"
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full border p-3 rounded"
          />

          <input
            type="number"
            placeholder="Budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full border p-3 rounded"
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border p-3 rounded"
          />

          <input
            type="url"
            placeholder="Image URL (optional)"
            value={form.image}
            onChange={(e) => {
              setForm({ ...form, image: e.target.value });
              setPreview(e.target.value);
              setFile(null);
            }}
            className="w-full border p-3 rounded"
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full border p-3 rounded"
          />

          {preview && (
            <img
              src={preview}
              alt="preview"
              className="h-40 mx-auto rounded object-cover"
            />
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {loading ? "Saving..." : editId ? "Update Project" : "Add Project"}
          </button>
        </motion.form>
      )}

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard
            key={p._id}
            project={p}
            isAdmin={isAdmin}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </motion.section>
  );
};

export default Projects;
