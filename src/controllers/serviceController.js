const serviceModel = require("../models/serviceModel");

//! service create
exports.createService = async (req, res) => {
  try {
    let { title, description, img } = req.body;

    let data = await serviceModel.create({
      title,
      description,
      img,
    });

    res.status(200).json({
      success: true,
      message: "Service create successfully.",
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

//! service get all
exports.allService = async (req, res) => {
  try {
    let data = await serviceModel.find();

    res.status(200).json({
      success: true,
      message: "All Data service Get.",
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

//! service single data get
exports.singleService = async (req, res) => {
  try {
    let { id } = req.params;
    let data = await serviceModel.findById(id);

    res.status(200).json({
      success: true,
      message: "All Data service Get.",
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

//! service single data update
exports.updateService = async (req, res) => {
  try {
    let { id } = req.params;
    let { title, description, img } = req.body;
    let data = await serviceModel.findByIdAndUpdate(
      id,
      { title, description, img },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Service update successfully.",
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

//! service single data delete
exports.deleteService = async (req, res) => {
  try {
    let { id } = req.params;

    let data = await serviceModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Service delete successfully.",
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
