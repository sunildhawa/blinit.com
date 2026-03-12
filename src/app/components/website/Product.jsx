"use client";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
      {/* Image */}
      <div className="h-40 bg-gray-200 rounded-lg flex items-center justify-center">
        <span className="text-gray-500">Image</span>
      </div>

      {/* Info */}
      <h3 className="mt-4 text-lg font-semibold">{product.name}</h3>
      <p className="text-gray-600 text-sm">{product.desc}</p>

      {/* Price + Button */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xl font-bold text-green-600">
          ₹{product.price}
        </span>
        <button className="bg-yellow-400 px-4 py-2 rounded-lg font-medium hover:bg-yellow-500 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
