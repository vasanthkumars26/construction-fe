const About = () => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold mb-4">About BuildPro Construction</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          BuildPro Construction is a trusted name in the construction industry,
          delivering high-quality residential, commercial, and industrial
          projects with a commitment to engineering excellence and client
          satisfaction.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <img
          src="https://as2.ftcdn.net/jpg/02/35/16/69/1000_F_235166969_grO6C8jG8ww64qWd5FkyKYIE7amRwc2T.jpg"
          alt="Construction site"
          className="rounded-xl shadow-lg"
        />

        <div>
          <h3 className="text-2xl font-semibold mb-4">Who We Are</h3>
          <p className="text-gray-600 mb-4">
            With years of experience in the construction sector, we specialize
            in designing and executing projects that combine durability,
            functionality, and modern architectural standards.
          </p>
          <p className="text-gray-600">
            Our skilled engineers, architects, and project managers work
            collaboratively to ensure each project is completed on time,
            within budget, and with uncompromised quality.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-gray-50 p-8 rounded-xl shadow-sm border">
          <h4 className="text-xl font-semibold mb-3">Our Mission</h4>
          <p className="text-gray-600">
            To deliver safe, sustainable, and innovative construction solutions
            that exceed client expectations and contribute positively to
            communities and infrastructure development.
          </p>
        </div>

        <div className="bg-gray-50 p-8 rounded-xl shadow-sm border">
          <h4 className="text-xl font-semibold mb-3">Our Vision</h4>
          <p className="text-gray-600">
            To become a leading construction company known for reliability,
            technical expertise, and long-term partnerships with clients.
          </p>
        </div>

        <div className="bg-gray-50 p-8 rounded-xl shadow-sm border">
          <h4 className="text-xl font-semibold mb-3">Our Values</h4>
          <p className="text-gray-600">
            Integrity, safety, quality, and accountability form the foundation
            of every project we undertake.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-2xl font-semibold mb-4">Why Choose Us</h3>
          <ul className="space-y-3 text-gray-600">
            <li> Experienced engineering and construction team</li>
            <li> High-quality materials and modern construction methods</li>
            <li> Strict safety and quality control standards</li>
            <li> Transparent project management and communication</li>
            <li> On-time delivery and budget-friendly execution</li>
          </ul>
        </div>

        <img
          src="https://thumbs.dreamstime.com/b/construction-site-sunset-7507349.jpg"
          alt="Completed building"
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
};

export default About;
