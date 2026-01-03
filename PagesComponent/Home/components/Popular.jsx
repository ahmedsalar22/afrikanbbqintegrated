import { useState, useEffect } from "react";
import axios from "axios";
import PopulorCardComp from "./PopulorCardComp";

const Popular = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Menu");
  const [products, setProducts] = useState([]); // State to store fetched products
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(""); // Error state

  const categories = ["All Menu", "Burger", "Chicken", "Pizza", "Desserts"];

  // Fetch products data from API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true); // Start loading
      try {
        const response = await axios.get(
          "https://africanbbg-backend-production.up.railway.app/api/user/products"
        );
        // Access the products inside the 'response' array
        setProducts(response.data.response || []); // Set products data
      } catch (error) {
        setError("Failed to fetch products. Please try again later.");
        console.error(error);
      } finally {
        setLoading(false); // End loading
      }
    };

    fetchProducts();
  }, []);
  console.log("productsssssssss", products);

  const filteredProducts =
    selectedCategory === "All Menu"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="w-full popularContainer">
      <div className="semi w-[90%] lg:w-[80%] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 headingsButton">
          <div className="heading">
            <div className="flex items-center gap-2 heading-one">
              <h2 className="font-Oleo Script font-[700] text-[24px] leading-[28.8px] text-[#CD2128]">
                Food Menu
              </h2>
              <img
                src="/assets/images/spoon.png"
                alt="Spoon"
                className="w-6 h-6"
              />
            </div>
            <div className="font-Barlow font-[800] text-[24px] md:text-[35px] leading-[30px] md:leading-[42px]">
              Popular Delicious Foods
            </div>
          </div>

          {/* Buttons Section */}
          <div className="mt-4 overflow-x-auto">
            <div className="flex gap-3 w-max flex-nowrap">
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedCategory(category)}
                  className={`py-2 px-4 whitespace-nowrap ${
                    selectedCategory === category
                      ? "bg-[#CD2128] text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Display Loading or Error */}
        {loading && <p>Loading products...</p>}
        {error && <p className="text-red-600">{error}</p>}

        {/* Card Grid Section */}
        <div className="grid grid-cols-1 gap-4 mt-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.length === 0 && !loading && (
            <p>No products available</p>
          )}
          {filteredProducts.map((product) => (
            <PopulorCardComp key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Popular;
