const ServiceCard = ({ title }) => {
  return (
    <div className="border p-6 rounded shadow hover:shadow-lg transition bg-white">
      <h3 className="text-xl font-semibold mb-2 text-gray-900">
        {title}
      </h3>
      <p className="text-gray-600">
        High-quality construction service delivered by experienced engineers and skilled professionals.
      </p>
    </div>
  );
};

export default ServiceCard;
