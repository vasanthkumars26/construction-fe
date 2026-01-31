const Experts = () => {
  return (
    <section className="py-20 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
      {/* Replace the image with a construction-related image */}
      <img
        src="https://images.unsplash.com/photo-1581092795369-2e84c95a020d"
        className="rounded-lg"
        alt="construction expert"
      />

      <div>
        <span className="uppercase tracking-widest text-sm text-gray-500">
          Our Experts
        </span>
        <h2 className="text-4xl font-bold my-4">
          Leading Construction Company
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Our team of experienced engineers and architects deliver top-notch
          construction and civil engineering services, ensuring quality, safety,
          and timely project completion.
        </p>

        <button className="mt-6 underline font-semibold">
          Learn More About Us
        </button>
      </div>
    </section>
  );
};

export default Experts;
