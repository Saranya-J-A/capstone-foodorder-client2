// src/pages/Cart.jsx
import { useCart } from "../context/CartContext";
import { useState } from "react";

const Cart = () => {
  const { cart, removeFromCart, clearCart, updateQuantity } = useCart();
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
  });

  const handlePayment = (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert("Cart is empty!");

    // Simple validation
    if (!cardDetails.name || !cardDetails.number || !cardDetails.expiry || !cardDetails.cvv) {
      return alert("Please fill all card details");
    }

    // Simulate payment process
    setTimeout(() => {
      setPaymentSuccess(true);
      clearCart();
      setCardDetails({ name: "", number: "", expiry: "", cvv: "" });
    }, 1000);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-yellow-400">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item._id}
                className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded shadow"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 object-cover rounded"
                />
                <div className="flex-1 ml-4">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.description}</p>
                  {item.offer && (
                    <p className="text-green-500 text-sm">{item.offer}% OFF</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    className="px-2 py-1 bg-gray-200 rounded"
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                </div>
                <div className="ml-4 font-bold">₹{item.price * item.quantity}</div>
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="ml-4 text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Payment Section */}
          <div className="mt-6 bg-white dark:bg-gray-800 p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-4">Payment Details</h3>
            <form onSubmit={handlePayment} className="space-y-3">
              <input
                type="text"
                placeholder="Cardholder Name"
                value={cardDetails.name}
                onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                placeholder="Card Number"
                value={cardDetails.number}
                onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                className="w-full p-2 border rounded"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                  className="w-1/2 p-2 border rounded"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                  className="w-1/2 p-2 border rounded"
                />
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="font-bold">Total: ₹{total}</span>
                <button
                  type="submit"
                  className="px-6 py-2 bg-yellow-400 text-black font-semibold rounded"
                >
                  Pay Now
                </button>
              </div>
            </form>
          </div>

          {paymentSuccess && (
            <p className="mt-4 text-green-500 font-semibold">
              Payment successful! Thank you for your order.
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default Cart;
