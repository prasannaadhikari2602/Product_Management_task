import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const products = JSON.parse(localStorage.getItem("Products")) || [];
  const product = products[Number(id)];

  if (!product) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <h2 className="text-2xl font-bold text-red-500">
          Product Not Found
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      {/* Product Details */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden w-full">
        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="h-100 md:h-150">
            <img
              src={product.url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-8 flex flex-col justify-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {product.name}
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {product.description}
            </p>

            <h2 className="text-3xl font-bold text-amber-600 mb-8">
              Rs. {product.price}
            </h2>

            <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-semibold transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;