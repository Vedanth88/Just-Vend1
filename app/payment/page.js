// --- PaymentPage.js ---
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PaymentModal from "../components/Modals/PaymentModal";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    totalPrice = 0,
    cartItems = [],
    user,
    address,
  } = location.state || {};

  const [isModalOpen, setIsModalOpen] = useState(false);

  const customerDetails = {
    id: user?.uid || "anonymous",
    name: user?.name || "Guest User",
    phone: user?.phone || "",
    email: user?.email || "guest@example.com",
  };

  const handlePaymentSuccess = () => {
    console.log("Payment successful! Navigating home.");
    alert("Payment Success");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-purple-50 flex flex-col items-center py-10 px-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 flex flex-col gap-5">
        <h2 className="text-2xl font-semibold text-center text-purple-700">
          Complete Your Order
        </h2>

        {/* Address Display */}
        <div className="bg-gray-100 rounded-lg p-4">
          <h3 className="font-semibold mb-2">Delivering To:</h3>
          {address ? (
            <p className="text-gray-700">{address}</p>
          ) : (
            <p className="text-gray-500">No address selected</p>
          )}
          <h3 className="font-semibold mb-1 mt-3">Customer:</h3>
          <p className="text-gray-600 text-sm">{customerDetails.name}</p>
          <p className="text-gray-600 text-sm">{customerDetails.phone}</p>
        </div>

        {/* Total */}
        <div className="text-center mt-4">
          <p className="text-lg text-gray-700">
            Total Payable:{" "}
            <span className="font-bold text-2xl text-purple-800">
              ₹{totalPrice}
            </span>
          </p>
        </div>

        {/* Pay Now Button */}
        <button
          onClick={() => setIsModalOpen(true)} // Open the modal
          className="w-full py-3 rounded-xl text-white font-semibold bg-purple-600 hover:bg-purple-700 transition-all"
        >
          Pay Now
        </button>
      </div>

      {/* Render the Payment Modal */}
      <PaymentModal
        isOpen={isModalOpen}
        close={() => setIsModalOpen(false)}
        totalPrice={totalPrice}
        customerDetails={customerDetails}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default PaymentPage;
