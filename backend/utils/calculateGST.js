const calculateGST = (amount) => {
  const gstRate = 0.05; // 5%
  const gst = amount * gstRate;
  const total = amount + gst;

  return { gst, total };
};

module.exports = calculateGST;