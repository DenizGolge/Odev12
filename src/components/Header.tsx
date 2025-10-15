import { Link } from "react-router";

const Header = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Explore Homes</h1>
            <p className="text-sm text-gray-500">Find your perfect stay</p>
          </div>
          <Link
            to="/homes/new"
            className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition duration-200 flex items-center"
          >
            <span className="mr-2">+</span> Add Home
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
