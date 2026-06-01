module.exports = (req, res, next) => {
  const { title, amount } = req.body;

  if (!title || amount == null) {
    return res.status(400).json({
      message: "Title and amount are required",
    });
  }

  if (isNaN(amount)) {
    return res.status(400).json({
      message: "Amount must be a number",
    });
  }

  next();
};
