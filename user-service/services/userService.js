const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/jwtUtil");

exports.registerUser = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  return user;
};

exports.loginUser = async (email, password) => {
  const user = await User.findOne({ where: { email } });

  if (!user) throw new Error("User not found");

  const match = await bcrypt.compare(password, user.password);

  if (!match) throw new Error("Invalid password");

  const token = generateToken(user);

  return token;
};

exports.getUser = async (id) => {
  return await User.findByPk(id);
};
