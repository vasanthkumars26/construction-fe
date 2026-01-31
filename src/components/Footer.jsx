const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 py-16 border-t">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Corporate Office */}
        <div>
          <h4 className="font-bold mb-4 text-gray-900">Corporate Office</h4>
          <p>Chennai, India</p>
          <p>+91 70944 79145</p>
          <p>info@constructionco.com</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-4 text-gray-900">Quick Links</h4>
          <ul className="space-y-2">
            <li className="hover:text-blue-600 cursor-pointer">Home</li>
            <li className="hover:text-blue-600 cursor-pointer">About Us</li>
            <li className="hover:text-blue-600 cursor-pointer">Projects</li>
            <li className="hover:text-blue-600 cursor-pointer">Services</li>
            <li className="hover:text-blue-600 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Services/Projects Highlights */}
        <div>
          <h4 className="font-bold mb-4 text-gray-900">Our Projects</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Residential Buildings</li>
            <li>Commercial Complexes</li>
            <li>Industrial Facilities</li>
            <li>Road & Infrastructure</li>
          </ul>
        </div>

        {/* Company Logo / Professional Image */}
        <div className="flex flex-col items-center">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&h=120&w=120"
            alt="Construction Company Logo"
            className="w-28 h-28 object-contain mb-4"
          />
          <p className="text-gray-600 text-center">
            Building the future with quality and precision.
          </p>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="max-w-7xl mx-auto px-6 flex justify-center gap-6 mt-10">
        <a href="#" className="text-gray-600 hover:text-blue-600">Facebook</a>
        <a href="#" className="text-gray-600 hover:text-blue-600">Instagram</a>
        <a href="#" className="text-gray-600 hover:text-blue-600">LinkedIn</a>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 py-6 border-t mt-10">
        © 2026 Construction Co. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
