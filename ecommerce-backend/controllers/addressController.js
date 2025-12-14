const Address = require("../models/Address");

const getAddresses = async (req, res) => {
  const addresses = await Address.find({
    user: req.user._id
  });
  res.json(addresses);
};

const addAddress = async (req, res) => {
  const address = await Address.create({
    user: req.user._id,
    fullName: req.body.fullName,
    phone: req.body.phone,
    street: req.body.street,
    city: req.body.city,
    pincode: req.body.pincode
  });

  res.status(201).json(address);
};

const deleteAddress = async (req, res) => {
  await Address.findByIdAndDelete(req.params.id);
  res.json({ message: "Address deleted" });
};

module.exports = {
  getAddresses,
  addAddress,
  deleteAddress
};
