const Product = require("../models/Product");

const spices = [
  { name: "Cardamom", category: "whole", price: 10 },
  { name: "Cloves", category: "whole", price: 8 },
  { name: "Chilli Powder", category: "powder", price: 5 },
];

module.exports = async () => {
  await Product.deleteMany();
  await Product.insertMany(spices);
  console.log("Seeded");
};