const Pricing = () => {
  const prices = [
    { service: "Residential Building", price: "₹1,50,000" },
    { service: "Commercial Complex", price: "₹3,00,000" },
    { service: "Industrial Facility", price: "₹5,00,000" },
    { service: "Road & Infrastructure", price: "₹2,50,000" },
    { service: "Interior Renovation", price: "₹80,000" }
  ];

  return (
    <section className="py-20 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
      {/* Construction Image */}
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&h=600&w=800"
        alt="Construction Projects"
        className="rounded-lg object-cover"
      />

      {/* Pricing List */}
      <div>
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Services & Pricing</h2>
        {prices.map((p, i) => (
          <div
            key={i}
            className="flex justify-between border-b py-4 items-center"
          >
            <h4 className="font-semibold text-gray-700">{p.service}</h4>
            <span className="font-bold text-gray-900">{p.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
