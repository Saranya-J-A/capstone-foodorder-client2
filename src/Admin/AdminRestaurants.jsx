import { useEffect, useState } from "react";
import api from "../api/api";
import { Trash2, Edit } from "lucide-react";

const AdminRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // editing restaurant
  const [form, setForm] = useState({ name: "", location: "", image: "" });

  // Load restaurants
  useEffect(() => {
    api.get("/admin/restaurants")
      .then(res => setRestaurants(res.data.restaurants || []))
      .finally(() => setLoading(false));
  }, []);

  // Handle add/edit submit
  const submit = (e) => {
    e.preventDefault();
    if (editing) {
      // Edit existing
      setRestaurants(prev =>
        prev.map(r => (r._id === editing ? { ...r, ...form } : r))
      );
      setEditing(null);
    } else {
      // Add new
      const newRestaurant = { _id: Date.now().toString(), ...form };
      setRestaurants(prev => [...prev, newRestaurant]);
    }
    setForm({ name: "", location: "", image: "" });
  };

  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure to delete?")) {
      setRestaurants(prev => prev.filter(r => r._id !== id));
    }
  };

  // Handle edit click
  const handleEdit = (r) => {
    setEditing(r._id);
    setForm({ name: r.name, location: r.location, image: r.image });
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-yellow-400">Manage Restaurants</h2>

      {/* Form for add/edit */}
      <form onSubmit={submit} className="mb-6 flex gap-3 flex-wrap">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 rounded flex-1"
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="border p-2 rounded flex-1"
          required
        />
        <input
          type="text"
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="border p-2 rounded flex-1"
          required
        />
        <button
          type="submit"
          className="bg-yellow-400 text-black px-4 rounded font-semibold"
        >
          {editing ? "Update" : "Add"}
        </button>
      </form>

      {/* Restaurants List */}
      <div className="grid md:grid-cols-3 gap-6">
        {restaurants.map((r) => (
          <div key={r._id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 relative">
            <img src={r.image} alt={r.name} className="h-36 w-full object-cover rounded" />
            <h3 className="text-lg mt-3 font-semibold">{r.name}</h3>
            <p className="text-sm text-gray-500">{r.location}</p>

            {/* Edit/Delete buttons */}
            <div className="absolute top-2 right-2 flex gap-2">
              <button onClick={() => handleEdit(r)} className="text-blue-500">
                <Edit size={18} />
              </button>
              <button onClick={() => handleDelete(r._id)} className="text-red-500">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminRestaurants;
