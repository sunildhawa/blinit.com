"use client";
import axios from "axios";
import { useEffect, useState } from "react";

export default function UsersPageUI() {
  const [data, setData] = useState([]);
  const [showUpdate, setShowUpdate] = useState(false);

  const [selectedUser, setSelectedUser] = useState({
    _id: "",
    name: "",
    age: "",
    email: "",
    status: "pending",
  });

  // 🔹 FETCH USERS
  const datafetch = async () => {
    const res = await axios.get("http://localhost:5000/student");
    setData(res.data);
  };

  useEffect(() => {
    datafetch();
  }, []);

  // 🔹 DELETE USER
  const deleteHandle = async (id) => {
    await axios.delete(`http://localhost:5000/delete/${id}`);
    datafetch();
  };

  // 🔹 UPDATE USER
  const updateHandle = async () => {
    await axios.put(
      `http://localhost:5000/update/${selectedUser._id}`,
      selectedUser
    );
    setShowUpdate(false);
    datafetch();
  };

  // 🔹 STATUS CHANGE
 const statusChange = async (id, status) => {
  await axios.put(`http://localhost:5000/status/${id}`, { status });
  datafetch();
};

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">User Management</h1>

        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Age</th>
                <th className="p-4">Email</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item._id} className="border-t text-center">

                  <td className="p-4">{item.name}</td>
                  <td className="p-4">{item.age}</td>
                  <td className="p-4">{item.email}</td>

                  {/* STATUS BADGE */}
                  <td className="p-4">
                    {item.status === "active" && (
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                        Active
                      </span>
                    )}
                    {item.status === "pending" && (
                      <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm">
                        Pending
                      </span>
                    )}
                    {item.status === "inactive" && (
                      <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm">
                        Inactive
                      </span>
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td className="p-4 flex flex-wrap gap-2 justify-center">
                    <button
                      onClick={() => {
                        setSelectedUser(item);
                        setShowUpdate(true);
                      }}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Update
                    </button>

                    <button
                      onClick={() => deleteHandle(item._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                    <button
                      onClick={() => statusChange(item._id, "active")}
                      className="bg-green-500 text-white px-2 py-1 rounded"
                    >
                      Active
                    </button>

                    <button
                      onClick={() => statusChange(item._id, "pending")}
                      className="bg-yellow-500 text-white px-2 py-1 rounded"
                    >
                      Pending
                    </button>

                    <button
                      onClick={() => statusChange(item._id, "inactive")}
                      className="bg-gray-600 text-white px-2 py-1 rounded"
                    >
                      Inactive
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* 🔹 UPDATE MODAL */}
        {showUpdate && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="bg-white p-6 w-[400px] rounded relative">

              <button
                onClick={() => setShowUpdate(false)}
                className="absolute top-3 right-3 text-lg"
              >
                ✖
              </button>

              <h2 className="text-xl font-bold mb-4">Update User</h2>

              <input
                value={selectedUser.name}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, name: e.target.value })
                }
                className="w-full border p-2 mb-3"
                placeholder="Name"
              />

              <input
                value={selectedUser.age}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, age: e.target.value })
                }
                className="w-full border p-2 mb-3"
                placeholder="Age"
              />

              <input
                value={selectedUser.email}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, email: e.target.value })
                }
                className="w-full border p-2 mb-3"
                placeholder="Email"
              />

              <select
                value={selectedUser.status}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, status: e.target.value })
                }
                className="w-full border p-2 mb-4"
              >
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </select>

              <button
                onClick={updateHandle}
                className="w-full bg-blue-600 text-white py-2 rounded"
              >
                Update User
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
