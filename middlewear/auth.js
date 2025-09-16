const { users } = require("../data/data");

const authenticate = (req, res, next) => {
  const token = req.headers["authorization"];
  if (token) {
    const user = users.find((u) => u.token === token);
    if (user) {
      req.user = user;
      return next();
    }
  }
  res.status(401).json({ message: "Unauthorized" });
};

module.exports = authenticate;
