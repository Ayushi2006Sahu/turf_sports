import { CreditCard, Lock, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Payment() {
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [bookingDetails, setBookingDetails] = useState({
    turf: "Selected Court",
    timeSlot: "Selected Time"
  });

  useEffect(() => {
    const details = sessionStorage.getItem("bookingDetails");
    if (details) {
      setBookingDetails(JSON.parse(details));
    }
  }, []);

  const payNow = () => {
    if (!window.Razorpay) {
      alert("Razorpay SDK not loaded");
      return;
    }

    setIsProcessing(true);

    const options = {
      key: "rzp_test_RzT4n7BdVnX3kQ", // ✅ test key id
      amount: 500 * 100, // ₹500 in paise
      currency: "INR",
      name: "Turf Booking",
      description: "Court Booking Payment",
      handler: function (response) {
        alert(
          "Payment Successful 🎉\n\nPayment ID: " +
            response.razorpay_payment_id +
            "\n\nTurf: " +
            bookingDetails.turf +
            "\nTime: " +
            bookingDetails.timeSlot
        );

        setIsProcessing(false);

        // optional redirect
        // window.location.href = "/booking-success";
      },
      prefill: {
        name: "Test User",
        email: "test@example.com",
        contact: "9999999999"
      },
      theme: {
        color: "#22c55e"
      },
      modal: {
        ondismiss: function () {
          setIsProcessing(false);
        }
      }
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", padding: "2rem" }}>
      

      <div style={{ maxWidth: "420px", margin: "auto", color: "white" }}>
        <h2 style={{ textAlign: "center" }}>Payment Checkout</h2>

        <p><b>Court:</b> {bookingDetails.turf}</p>
        <p><b>Time Slot:</b> {bookingDetails.timeSlot}</p>
        <p><b>Total Amount:</b> ₹500</p>

        <button
          onClick={payNow}
          disabled={isProcessing}
          style={{
            width: "100%",
            padding: "14px",
            background: "#22c55e",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
            marginTop: "20px"
          }}
        >
          {isProcessing ? "Processing..." : "Pay ₹500"}
          {!isProcessing && <ArrowRight size={18} style={{ marginLeft: 6 }} />}
        </button>

        <p style={{ textAlign: "center", marginTop: 10, fontSize: 12 }}>
          <Lock size={14} /> Secured by Razorpay (Test Mode)
        </p>
      </div>
    </div>
  );
}
