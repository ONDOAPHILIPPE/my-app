// src/components/CheckoutButton.jsx
"use client"
import React, { useState } from "react";

const CheckoutButton = ({ amount }) => {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    try {
      const phoneNumber = prompt("Enter your Orange Money phone number:");

      const res = await fetch("http://localhost:5000/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, phoneNumber }),
      });

      const data = await res.json();

      if (data.success) {
        alert("✅ Payment successful!");
      } else {
        alert("❌ Payment failed: " + (data.message || "Try again"));
      }
    } catch (err) {
      console.error(err);
      alert("❌ Payment failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className="w-full bg-green-600 text-white py-4 rounded-md font-semibold hover:bg-green-700 transition-colors"
    >
      {loading ? "Processing..." : `Pay ${amount.toFixed(2)} FCFA`}
    </button>
  );
};

export default CheckoutButton;
