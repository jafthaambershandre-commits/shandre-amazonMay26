import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function CheckoutPage({ cart, setCart }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    address: "",
    delivery: "Standard (3–5 days)",
    payment: "Credit Card",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = () => {
    if (cart.length === 0) return;

    // validation
    if (!form.name.trim() || !form.address.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    // create order object
    const newOrder = {
      items: cart,
      total: subtotal,
      customer: form,
      date: new Date().toISOString(),
    };

    // save order history
    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, newOrder])
    );

    // save checkout form (optional auto-fill feature)
    localStorage.setItem("checkoutForm", JSON.stringify(form));

    // clear cart
    setCart([]);
    localStorage.removeItem("cart");

    // reset form
    setForm({
      name: "",
      address: "",
      delivery: "Standard (3–5 days)",
      payment: "Credit Card",
    });

    // go to confirmation
    navigate("/confirmation");
  };

  return (
    <section className="checkout-container">
      <h1>Checkout</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty. Add items before checking out.</p>
      ) : (
        <>
          {/* ORDER SUMMARY */}
          <div className="checkout-summary">
            <h2>Order Summary</h2>

            {cart.map((item) => (
              <div key={item.id} className="checkout-item">
                <p>
                  {item.name} x {item.qty}
                </p>
                <p>R{(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}

            <h3>Subtotal: R{subtotal.toFixed(2)}</h3>
          </div>

          {/* FORM */}
          <div className="checkout-form">
            <label>
              Full Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Enter your name"
              />
            </label>

            <label>
              Address
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                type="text"
                placeholder="Street, City, Province"
              />
            </label>

            <label>
              Delivery Option
              <select
                name="delivery"
                value={form.delivery}
                onChange={handleChange}
              >
                <option>Standard (3–5 days)</option>
                <option>Express (1–2 days)</option>
              </select>
            </label>

            <label>
              Payment Method
              <select
                name="payment"
                value={form.payment}
                onChange={handleChange}
              >
                <option>Credit Card</option>
                <option>Debit Card</option>
                <option>Cash on Delivery</option>
              </select>
            </label>
          </div>

          {/* ACTIONS */}
          <div className="checkout-actions">
            <button className="place-order-btn" onClick={placeOrder}>
              Place Your Order
            </button>
          </div>
        </>
      )}
    </section>
  );
}