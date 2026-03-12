"use client";
import { useState } from "react";

export default function CategoryModule() {
  const [categories, setCategories] = useState([
    { id: 1, name: "Electronics", status: "active" },
    { id: 2, name: "Clothing", status: "active" },
    { id: 3, name: "Shoes", status: "inactive" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [categoryName, setCategoryName] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* 🔹 HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Category Management</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Category
        </button>
      </div>

      {/* 🔹 CATEGORY TABLE */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-4 text-left">#</th>
              <th className="p-4 text-left">Category Name</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((cat, index) => (
              <tr key={cat.id} className="border-t">
                <td className="p-4">{index + 1}</td>
                <td className="p-4 font-medium">{cat.name}</td>

                <td className="p-4">
                  {cat.status === "active" ? (
                    <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
                      Active
                    </span>
                  ) : (
                    <span className="px-3 py-1 text-sm rounded-full bg-red-100 text-red-700">
                      Inactive
                    </span>
                  )}
                </td>

                <td className="p-4 flex gap-2 justify-center">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded">
                    Edit
                  </button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔹 ADD / UPDATE MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 w-[400px] rounded relative">

            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-lg"
            >
              ✖
            </button>

            <h2 className="text-xl font-bold mb-4">Add Category</h2>

            <input
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="w-full border p-2 mb-4"
              placeholder="Category Name"
            />

            <select className="w-full border p-2 mb-4">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button className="w-full bg-blue-600 text-white py-2 rounded">
              Save Category
            </button>

          </div>
        </div>
      )}
    </div>
  );
}
