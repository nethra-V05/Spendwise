const Budget = require("../models/budget");
const Transaction = require("../models/transaction");

exports.createBudget = async (req, res) => {
  try {
    const budget = await Budget.create({
      ...req.body,
      userId: req.user.id
    });

    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({
      userId: req.user.id
    });

    const transactions = await Transaction.find({
      userId: req.user.id,
      type: "expense"
    });

    const result = budgets.map((budget) => {
      let spent = 0;

      transactions.forEach((item) => {
        if (
          item.category === budget.category &&
          item.date.toISOString().slice(0, 7) === budget.month
        ) {
          spent += item.amount;
        }
      });

      return {
        ...budget.toObject(),
        spent,
        remaining: budget.amount - spent
      };
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getBudgetById = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.status(200).json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id
      },
      req.body,
      { new: true, runValidators: true }
    );

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.status(200).json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.status(200).json({ message: "Budget deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
