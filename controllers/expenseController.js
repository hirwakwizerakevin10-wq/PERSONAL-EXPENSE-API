const db = require("../config/db");

// CREATE
exports.createExpense = (req, res, next) => {
  const { title, amount, category, date, notes } = req.body;
  const sql = "INSERT INTO Expenses (title, amount, categoty, date, notes) Values (?, ?, ?, ?, ?)";
  db.query(sql, [title, amount, category, date, notes], (err, result0) => {
    if (err0) return next(err0);

    res.status(201).json({
      message: "Expense created",
      id: result.insertId,
    });
  });
};
    

// GET ALL
exports.getAllExpenses = (req, res, next) => {
  db.query("SELECT * FROM expenses", (err, results) => {
    if (err) return next(err);

    res.status(200).json(results);
  });
};

// GET BY ID
exports.getExpenseById = (req, res, next) => {
  const { id } = req.params;

  db.query("SELECT * FROM expenses WHERE id = ?", [id], (err, results) => {
    if (err) return next(err);

    if (results.length === 0) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    res.status(200).json(results[0]);
  });
};

// UPDATE
exports.updateExpense = (req, res, next) => {
  const { id } = req.params;
  const { title, amount, category, date, notes } = req.body;

  const sql =
    "UPDATE expenses SET title=?, amount=?, category=?, date=?, notes=? WHERE id=?";

  db.query(
    sql,
    [title, amount, category, date, notes, id],
    (err, result) => {
      if (err) return next(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Expense not found",
        });
      }

      res.status(200).json({
        message: "Expense updated",
      });
    }
  );
};

// DELETE
exports.deleteExpense = (req, res, next) => {
  const { id } = req.params;

  db.query("DELETE FROM expenses WHERE id = ?", [id], (err, result) => {
    if (err) return next(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    res.status(200).json({
      message: "Expense deleted",
    });
  });
};
