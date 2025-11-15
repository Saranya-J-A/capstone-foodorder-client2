import { useEffect, useState } from "react";
import api from "../api/api";
import { Trash2, Edit } from "lucide-react";

const AdminItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ restaurant: "", name: "", description: "", price: "", image: "" });

  // Load items
  useEffect(() => {
    api.get("/admin/items")
      .then(res => setItems(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  // Handle add/edit submit
  const submit = (e) => {
    e.preventDefault();
    if (editing) {
      setItems(prev =>
        prev.map(i => (i._id === editing ? { ...i, ...form, price: Number(form.price) } : i))
      );
      setEditing(null);
    } else {
      const newItem = { _id: Date.now().toString(), ...form, price: Number(form.price) };
      setItems(prev => [...prev, newItem]);
    }
    setForm({ restaurant: "", name: "", description: "", price: "", image: "" });
  };

  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure to delete?")) {
      setItems(prev => prev.filter(i => i._id !== id));
    }
  };

  // Handle edit click
  const handleEdit = (i) => {
    setEditing(i._id);
    setForm({ restaurant: i.restaurant, name: i.name, description: i.description, price: i.price, image: i.image });
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-yellow-400">Manage Menu Items</h2>

      {/* Form */}
      <form onSubmit={submit} className="mb-6 flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Restaurant ID"
          value={form.restaurant}
          onChange={(e) => setForm({ ...form, restaurant: e.target.value })}
          className="border p-2 rounded flex-1"
          required
        />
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
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border p-2 rounded flex-1"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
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

      {/* Items List */}
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((i) => (
          <div key={i._id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 relative">
            <img src={i.image} alt={i.name} className="h-36 w-full object-cover rounded" />
            <h3 className="text-lg mt-3 font-semibold">{i.name}</h3>
            <p className="text-sm text-gray-500">{i.description}</p>
            <span className="font-bold mt-2 block">₹{i.price}</span>

            {/* Edit/Delete buttons */}
            <div className="absolute top-2 right-2 flex gap-2">
              <button onClick={() => handleEdit(i)} className="text-blue-500">
                <Edit size={18} />
              </button>
              <button onClick={() => handleDelete(i._id)} className="text-red-500">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminItems;
