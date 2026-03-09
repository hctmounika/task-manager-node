const userService = require("../services/userService");

exports.register = async (req, res) => {
  try {
    const user = await userService.registerUser(req.body);

    res.json(user);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.login = async (req, res) => {
  try {
    const token = await userService.loginUser(
      req.body.email,
      req.body.password,
    );

    res.json({ token });
  } catch (err) {
    res.status(401).json(err.message);
  }
};

exports.getUser = async (req, res) => {
  const user = await userService.getUser(req.params.id);

  res.json(user);
};
