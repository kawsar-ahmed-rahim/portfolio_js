const advantageModel = require("../models/advantageModel");

//! advantage create
exports.createAdvantage = async (req, res) => {
  try {
    let { title, category, percent, time } = req.body;

    let data = await advantageModel.create({
      title,
      category,
      percent,
      time,
    });

    res.status(200).json({
      success: true,
      message: "advantage create successfully.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};

//! advantage get all
exports.allAdvantage = async (req, res) => {
  try {
    let data = await advantageModel.find();

    res.status(200).json({
      success: true,
      message: "All Data advantage Get.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};

//! advantage single data get
exports.singleAdvantage = async (req, res) => {
  try {
    let { id } = req.params;
    let data = await advantageModel.findById(id);

    res.status(200).json({
      success: true,
      message: "All Data advantage Get.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};

//! advantage single data update
exports.updateAdvantage = async (req, res) => {
  try {
    let { id } = req.params;
    let { title, category, percent, time } = req.body;
    let data = await advantageModel.findByIdAndUpdate(
      id,
      { title, category, percent, time },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Advantage update successfully.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};

//! advantage single data delete
exports.deleteAdvantage = async (req, res) => {
  try {
    let { id } = req.params;

    let data = await advantageModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Advantage delete successfully.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};
