import { useEffect, useState } from "react";
import type { Home } from "./HomePage";
import { Link, useParams, useNavigate } from "react-router";
import { api } from "../api/api";

const HomeDetailPage = () => {
  const [home, setHome] = useState<Home>();
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      api.get(`/homes/${id}`).then((res) => setHome(res.data));
    }
  }, [id]);

  const handleDelete = () => {
    if (window.confirm("Bu ilanı silmek istediğinizden emin misiniz?")) {
      api.delete(`/homes/${id}`).then(() => {
        alert("İlan başarıyla silindi.");
        navigate("/homes");
      });
    }
  };

  if (!home) return <div className="text-center p-10">Yükleniyor...</div>;

  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-6 lg:p-8">
      <Link
        to="/homes"
        className="text-slate-700 hover:underline mb-4 inline-block"
      >
        &larr; Back to listings
      </Link>

      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <img
          src={home.imageUrl}
          alt={home.title}
          className="w-full h-96 object-cover"
        />

     
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{home.title}</h1>
              <p className="text-md text-gray-500 mt-1">{home.location}</p>
            </div>
            <div className="flex space-x-2">
              <Link
                to={`/homes/${id}/edit`}
                className="text-gray-500 hover:text-gray-800 p-2 rounded-full hover:bg-gray-100"
              >
                ✏️
              </Link>
              <button
                onClick={handleDelete}
                className="text-gray-500 hover:text-red-600 p-2 rounded-full hover:bg-gray-100"
              >
                🗑️
              </button>
            </div>
          </div>

          <div className="flex items-center text-gray-700 my-4 border-t border-b py-3 space-x-4">
            <span>👤 {home.guests} Guests</span>
            <span>🛏️ {home.bedrooms} Bedrooms</span>
            <span>🛁 {home.bathrooms} Bathrooms</span>
          </div>

          <h2 className="text-xl font-semibold text-gray-800 mt-6">
            About this place
          </h2>
          <p className="text-gray-600 mt-2">{home.description}</p>

          <h2 className="text-xl font-semibold text-gray-800 mt-6">
            Amenities
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2 mt-4">
            {home.amenities.map((amenity) => (
              <div key={amenity} className="flex items-center text-gray-700">
                <span className="text-red-500 mr-2">✓</span>
                {amenity}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 p-6 flex justify-between items-center border-t">
          <p className="text-2xl font-bold text-gray-900">
            ${home.pricePerNight}{" "}
            <span className="font-normal text-lg text-gray-600">/night</span>
          </p>
          <button className="bg-red-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-600 transition duration-300">
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeDetailPage;
