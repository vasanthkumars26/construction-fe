const Hero = () => {
  return (
    <section
      className="relative h-[90vh] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&h=900&w=1600')"
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full max-w-7xl mx-auto px-6">
        <div className="text-white max-w-xl">
          <h1 className="text-5xl font-bold mb-4 tracking-wide">
            BUILDPRO CONSTRUCTION
          </h1>
          <p className="mb-6 text-lg">
            Delivering high-quality residential, commercial, and infrastructure projects with precision and excellence.
          </p>
          <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
            OUR PROJECTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
