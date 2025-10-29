import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaMoneyBillWave, FaCreditCard, FaCcVisa } from "react-icons/fa";
import { SiGooglepay, SiPhonepe, SiPaytm } from "react-icons/si";

const PaymentModal = ({ isOpen, close, totalPrice }) => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [upiId, setUpiId] = useState("");
  const [error, setError] = useState("");
  const [selectedUpiApp, setSelectedUpiApp] = useState(null);

  // ✅ Load Razorpay script once
  useEffect(() => {
    if (!window.Razorpay) {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  if (!isOpen) return null;

  const handlePayment = () => {
    if (!selectedMethod) {
      alert("Please select a payment method 🪙");
      return;
    }

    // 🔸 UPI validation
    if (selectedMethod === "upi") {
      if (!upiId.trim()) {
        setError("Please enter your UPI ID 🙏");
        return;
      }
      const validUpi = /^[\w.-]+@[\w.-]+$/;
      if (!validUpi.test(upiId)) {
        setError("Invalid UPI ID format 😅");
        return;
      }
      setError("");
      alert(
        `✅ Payment successful via ${selectedUpiApp || "UPI"} for ${upiId}`
      );
      close();
      return;
    }

    // 🔸 COD
    if (selectedMethod === "cod") {
      alert("✅ Order placed successfully with Cash on Delivery!");
      close();
      return;
    }

    // 🔸 Razorpay (for Cards)
    const options = {
      key: "rzp_test_xxxxxxxxxxxxx", // Replace with your test key
      amount: totalPrice * 100,
      currency: "INR",
      name: "SimpleSpend",
      description: "Order Payment",
      handler: function (response) {
        alert(`✅ Payment Successful! ID: ${response.razorpay_payment_id}`);
        close();
      },
      theme: { color: "#8b5cf6" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const paymentOptions = [
    {
      id: "upi",
      label: "UPI",
      icon: <SiGooglepay className="text-3xl text-green-500" />,
    },
    {
      id: "credit",
      label: "Credit Card",
      icon: <FaCcVisa className="text-3xl text-blue-500" />,
    },
    {
      id: "debit",
      label: "Debit Card",
      icon: <FaCreditCard className="text-3xl text-purple-500" />,
    },
    {
      id: "cod",
      label: "Cash on Delivery",
      icon: <FaMoneyBillWave className="text-3xl text-yellow-500" />,
    },
  ];

  const upiApps = [
    {
      id: "gpay",
      label: "Google Pay",
      icon: <SiGooglepay className="text-4xl text-blue-600" />,
    },
    {
      id: "phonepe",
      label: "PhonePe",
      icon: <SiPhonepe className="text-4xl text-purple-600" />,
    },
    {
      id: "paytm",
      label: "Paytm",
      icon: <SiPaytm className="text-4xl text-sky-600" />,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dim background */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          {/* Bottom Sheet */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-50 p-6"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
          >
            {/* Handle bar */}
            <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-4" />

            <h2 className="text-xl font-semibold text-purple-700 text-center mb-1">
              Select Payment Method
            </h2>
            <p className="text-gray-600 text-center mb-5">
              Payable Amount:{" "}
              <span className="font-bold text-gray-800">₹{totalPrice}</span>
            </p>

            {/* Payment Options */}
            <div className="grid grid-cols-2 gap-4">
              {paymentOptions.map((opt) => (
                <motion.div
                  key={opt.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedMethod(opt.id)}
                  className={`cursor-pointer flex flex-col items-center justify-center p-4 border rounded-2xl transition-all duration-200 ${
                    selectedMethod === opt.id
                      ? "bg-purple-100 border-purple-600 shadow-md scale-105"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {opt.icon}
                  <span className="mt-2 font-medium text-gray-700">
                    {opt.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* UPI input + apps */}
            <AnimatePresence>
              {selectedMethod === "upi" && (
                <motion.div
                  key="upi-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="mt-6 text-left"
                >
                  <label className="block text-gray-700 font-medium mb-2">
                    Enter your UPI ID
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. vedanth@okaxis"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:border-purple-500"
                  />
                  {error && (
                    <p className="text-red-500 text-sm mt-2">{error}</p>
                  )}

                  {/* UPI Apps */}
                  <motion.div
                    className="flex items-center justify-between mt-5 px-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {upiApps.map((app) => (
                      <motion.div
                        key={app.id}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedUpiApp(app.label)}
                        className={`flex flex-col items-center gap-1 cursor-pointer transition-all duration-200 ${
                          selectedUpiApp === app.label
                            ? "scale-110 border-b-2 border-purple-600"
                            : "opacity-80 hover:opacity-100"
                        }`}
                      >
                        {app.icon}
                        <span className="text-xs text-gray-600">
                          {app.label}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            <div className="mt-6">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={handlePayment}
                className="w-full bg-purple-600 text-white font-semibold py-3 rounded-2xl hover:bg-purple-700 shadow-lg hover:shadow-purple-300 transition-all"
              >
                {selectedMethod === "cod"
                  ? "Place Order (COD)"
                  : selectedMethod === "upi"
                  ? "Pay Now"
                  : selectedMethod
                  ? "Proceed to Pay"
                  : "Select Payment Method"}
              </motion.button>

              <button
                onClick={close}
                className="mt-3 w-full text-gray-500 hover:text-red-600 font-semibold"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal;
