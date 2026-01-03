import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function ProductDetails() {
  const { id } = useParams(); // Get product ID from URL params
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://africanbbg-backend-production.up.railway.app/api/user/product/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setProduct(response.data.response); // Assuming response structure
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to fetch product details"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="flex flex-col items-center space-y-4">
          {/* Tailwind Animated Loader */}
          <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
          <p className="text-lg font-medium text-blue-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="text-center">
          <p className="text-2xl font-semibold text-red-500">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-10 text-center">
          Product Details
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div>
            <img
              src={`https://africanbbg-backend-production.up.railway.app/${product.image}`}
              alt={product.name}
              className="rounded-lg shadow-md w-full h-80 object-cover"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-gray-700">
              {product.name}
            </h2>
            <p className="text-lg text-gray-600">
              <span className="font-semibold">Description:</span>{" "}
              {product.description}
            </p>
            <p className="text-lg text-gray-600">
              <span className="font-semibold">Price:</span>{" "}
              <span className="text-green-600 font-bold">${product.price}</span>
            </p>
            <p className="text-lg text-gray-600">
              <span className="font-semibold">Quantity:</span>{" "}
              {product.quantity}
            </p>
            <p className="text-lg text-gray-600">
              <span className="font-semibold">Category:</span>{" "}
              {product.category || "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
