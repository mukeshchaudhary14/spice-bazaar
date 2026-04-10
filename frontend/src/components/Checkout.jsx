import API from "../api";

const handlePayment = async () => {
  const { data } = await API.post("/payment/create", {
    amount: totalAmount,
  });

  const options = {
    key: "YOUR_RAZORPAY_KEY",
    amount: data.amount,
    currency: "INR",
    order_id: data.id,
    handler: function () {
      alert("Payment Successful");
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};