import { motion, useScroll, useTransform } from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const videoRef = useRef(null);

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 450], [1, 0]);
  const scale = useTransform(scrollY, [0, 450], [1, 1.05]);
  const navigate = useNavigate();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        entry.isIntersecting ? video.play().catch(() => {}) : video.pause();
      },
      { threshold: 0.35 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const services = [
    { name: "Residential Construction", price: "From ₹12 Lakhs" },
    { name: "Commercial Buildings", price: "From ₹25 Lakhs" },
    { name: "Industrial Projects", price: "From ₹40 Lakhs" },
    { name: "Renovation & Remodeling", price: "From ₹5 Lakhs" },
  ];

  const reviews = [
    { name: "Suresh Kumar", rating: 5, comment: "Excellent construction quality and timely delivery." },
    { name: "Amit Sharma", rating: 4, comment: "Professional team and transparent communication." },
    { name: "Meena Raj", rating: 5, comment: "Our dream home was built perfectly. Highly recommended!" },
  ];

  return (
    <div className="w-full bg-gray-50">

      {/* HERO */}
      <section className="relative h-[100vh] overflow-hidden flex items-center justify-center">
        <motion.video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1920"
          style={{ opacity, scale }}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://videos.pexels.com/video-files/1079337/1079337-hd_1920_1080_25fps.webm"
            type="video/webm"
          />
        </motion.video>

        <motion.div style={{ opacity }} className="absolute inset-0 bg-black/60" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-center text-white px-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            BuildPro Construction
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Engineering Excellence. Trusted Results.
          </p>
          <button
            onClick={() => navigate("/projects")}
            className="bg-blue-700 hover:bg-blue-800 px-10 py-4 rounded-md text-lg font-semibold"
          >
            Explore Projects
          </button>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="max-w-7xl mx-auto py-20 px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.img
          src="https://media.istockphoto.com/id/1420678520/photo/building-site-at-sunset.jpg?s=612x612&w=0&k=20&c=HoDUK1RxsH78Fj9D34nao_MUTbf-vR3G97zUWMtES4k="
          className="rounded-lg shadow-md"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        />
        <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }}>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
          <p className="text-gray-600 mb-4">
            We deliver premium residential, commercial, and industrial
            construction projects with focus on quality, safety, and timelines.
          </p>
          <p className="text-gray-600">
            Our team ensures every structure meets modern engineering standards.
          </p>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Core Services</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-100 rounded-xl p-8 shadow-sm border text-center"
              >
                <h3 className="text-lg font-semibold mb-2">{s.name}</h3>
                <p className="text-blue-700 font-bold">{s.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Completed Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
              "https://as2.ftcdn.net/jpg/03/26/33/85/1000_F_326338510_THgYPZMDmYXhAz47Xc1llXvEL0EBK4bd.jpg",
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ23aoniIXJ7zH8cordHUGuF0i6Rol6WK4usQ&s",
              "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlpFaf71EKPMGZ5zCORAp5o5dhxu52AK0vmg&s",
              "https://www.shutterstock.com/image-photo/under-construction-house-villasvillas-concreate-600nw-2463217349.jpg",
            ].map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.04 }}
                className="rounded-lg overflow-hidden shadow-md border"
              >
                <img
                  src={img + "?q=80&w=900"}
                  className="w-full aspect-video object-contain bg-gray-200"
                  alt="Project"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Client Testimonials</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((r, i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="bg-white p-8 rounded-xl shadow-md border">
                <h4 className="font-semibold mb-2">{r.name}</h4>
                <div className="flex mb-3">
                  {[...Array(r.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-600 italic">“{r.comment}”</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
