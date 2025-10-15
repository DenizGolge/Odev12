import { useNavigate, useParams, Link } from "react-router";
import { useEffect, useState } from "react";
import { api } from "../api/api";
import type { Home } from "./HomePage";

const EditHomePage = () => {
  const [formState, setFormState] = useState<
    (Omit<Home, "amenities"> & { amenities: string }) | null
  >(null);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/homes/${id}`).then((res) => {
      const homeData = res.data;
      setFormState({ ...homeData, amenities: homeData.amenities.join(", ") });
    });
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!formState) return;
    const { name, value } = e.target;
    setFormState((prev) => (prev ? { ...prev, [name]: value } : null));
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState) return;

    const amenitiesArray = formState.amenities
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const updatedHome = {
      ...formState,
      pricePerNight: parseInt(String(formState.pricePerNight)) || 0,
      guests: parseInt(String(formState.guests)) || 0,
      bedrooms: parseInt(String(formState.bedrooms)) || 0,
      bathrooms: parseInt(String(formState.bathrooms)) || 0,
      amenities: amenitiesArray,
    };

    api.put(`/homes/${id}`, updatedHome).then(() => {
      alert("İlan başarıyla güncellendi!");
      navigate(`/homes/${id}`);
    });
  };

  if (!formState) return <div className="text-center p-10">Yükleniyor...</div>;

  return (
    <div className="container mx-auto max-w-2xl p-4 sm:p-6 lg:p-8">
      <Link
        to={`/homes/${id}`}
        className="text-slate-700 hover:underline mb-4 inline-block"
      >
        &larr; Back to Details
      </Link>
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Edit Home</h1>

        <form onSubmit={handleEdit} className="space-y-6">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700"
            >
              Title *
            </label>
            <input
              type="text"
              name="title"
              id="title"
              value={formState.title}
              onChange={handleChange}
              required
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
            />



          </div>
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700"
            >
              Description *
            </label>
            <textarea
              name="description"
              id="description"
              value={formState.description}
              onChange={handleChange}
              rows={4}
              required
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="pricePerNight"
                className="block text-sm font-medium text-gray-700"
              >
                Price per night ($) *
              </label>
              <input
                type="number"
                name="pricePerNight"
                id="pricePerNight"
                value={formState.pricePerNight}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
              />
            </div>
            <div>
              <label
                htmlFor="location"
                className="block text-sm font-medium text-gray-700"
              >
                Location *
              </label>
              <input
                type="text"
                name="location"
                id="location"
                value={formState.location}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="imageUrl"
              className="block text-sm font-medium text-gray-700"
            >
              Image URL
            </label>
            <input
              type="text"
              name="imageUrl"
              id="imageUrl"
              value={formState.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="guests"
                className="block text-sm font-medium text-gray-700"
              >
                Guests *
              </label>
              <input
                type="number"
                name="guests"
                id="guests"
                value={formState.guests}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
              />
            </div>
            <div>
              <label
                htmlFor="bedrooms"
                className="block text-sm font-medium text-gray-700"
              >
                Bedrooms *
              </label>
              <input
                type="number"
                name="bedrooms"
                id="bedrooms"
                value={formState.bedrooms}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
              />
            </div>
            <div>
              <label
                htmlFor="bathrooms"
                className="block text-sm font-medium text-gray-700"
              >
                Bathrooms *
              </label>
              <input
                type="number"
                name="bathrooms"
                id="bathrooms"
                value={formState.bathrooms}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="amenities"
              className="block text-sm font-medium text-gray-700"
            >
              Amenities (comma-separated)
            </label>
            <input
              type="text"
              name="amenities"
              id="amenities"
              value={formState.amenities}
              onChange={handleChange}
              placeholder="WiFi, Kitchen, Air Conditioning"
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
            />
          </div>
          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-red-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-600 transition duration-200"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditHomePage;
