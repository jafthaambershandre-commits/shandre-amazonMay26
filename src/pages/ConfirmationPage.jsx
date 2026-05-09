import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ConfirmationPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <section className="confirmation-container">
      <h1>Thank you!</h1>
      <p>Your order has been placed successfully.</p>
      <p>You will receive an email confirmation shortly.</p>

      <button
        type="button"
        className="back-home-btn"
        onClick={() => navigate("/")}
      >
        Continue Shopping
      </button>
    </section>
  );
}