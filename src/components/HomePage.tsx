import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Link } from "react-router";

export type Home = {
  id: number;
  title: string;
  description: string;
  pricePerNight: number;
  location: string;
  imageUrl: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
};

const HomeCard = ({ home }: { home: Home }) => (
  <Link to={`/homes/${home.id}`} className="block group">
    <div className="bg-white rounded-xl shadow-md overflow-hidden transform group-hover:-translate-y-1 transition-transform duration-300">
      <img
        src={home.imageUrl} 
        alt={home.title}
        className="w-full h-56 object-cover"
      />
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{home.title}</h3>
        <p className="text-sm text-gray-500 mt-1">{home.location}</p>
        <div className="flex items-center text-gray-600 text-sm mt-3 space-x-3">
          <span>{home.guests} guests</span>
          <span>&middot;</span>
          <span>{home.bedrooms} bed</span>
          <span>&middot;</span>
          <span>{home.bathrooms} bath</span>
        </div>
        <p className="text-lg font-bold text-gray-900 mt-3">
          ${home.pricePerNight}{" "}
          <span className="font-normal text-sm text-gray-600">/night</span>
        </p>
      </div>
    </div>
  </Link>
);

const HomePage = () => {
  const [homes, setHomes] = useState<Home[]>([]);

  useEffect(() => {
    api.get("/homes").then((res) => setHomes(res.data));
  }, []);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {homes.map((home) => (
          <HomeCard key={home.id} home={home} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
