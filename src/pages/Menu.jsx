// src/pages/Menu.jsx
import { useEffect, useState } from "react";
import api from "../api/api";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Menu = () => {
  const { id } = useParams();
  const [items, setItems] = useState([]);
  const { cart, addToCart } = useCart();
  const [addedItems, setAddedItems] = useState([]);

  useEffect(() => {
    if (!id) return;
    api.get(`/items?restaurant=${id}`)
      .then((res) => setItems(res.data || []))
      .catch(() => setItems([]));
  }, [id]);

  const handleAdd = (item) => {
    // Apply discount if offer exists
    const discountedPrice = item.offer
      ? Math.round(item.price * (1 - item.offer / 100))
      : item.price;

    const itemWithOffer = {
      ...item,
      price: discountedPrice,
      quantity: 1,
    };

    const existing = cart.find((i) => i._id === item._id);
    if (existing) {
      addToCart({ ...itemWithOffer, quantity: existing.quantity + 1 });
    } else {
      addToCart(itemWithOffer);
    }

    if (!addedItems.includes(item._id)) {
      setAddedItems((prev) => [...prev, item._id]);
    }
  };

  const isAdded = (item) => addedItems.includes(item._id);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-yellow-400">Menu</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((i) => (
          <div key={i._id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
            <img
              src={i.image}
              alt={i.name}
              className="h-36 w-full object-cover rounded"
            />
            <h3 className="text-lg mt-3 font-semibold">{i.name}</h3>
            <p className="text-sm text-gray-500">{i.description}</p>
            {i.offer && (
              <span className="text-green-500 font-semibold text-sm">
                {i.offer}% OFF
              </span>
            )}
            <div className="mt-2 flex justify-between items-center">
              <span className="font-bold">
                ₹{i.offer ? Math.round(i.price * (1 - i.offer / 100)) : i.price}
              </span>
              <button
                onClick={() => handleAdd(i)}
                className={`px-3 py-1 rounded ${
                  isAdded(i) ? "bg-green-500 text-white" : "bg-yellow-400 text-black"
                }`}
              >
                {isAdded(i) ? "Added" : "Add"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
