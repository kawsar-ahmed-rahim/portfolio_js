const commentModel = require("../models/commentModel");

//! comment create
exports.createComment = async (req, res) => {
  try {
    let { blogID, name, email, comment } = req.body;

    let data = await commentModel.create({
      blogID, name, email, comment
    });

    res.status(200).json({
      success: true,
      message: "Comment create successfully.",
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

//! comment get all
exports.allComment = async (req, res) => {
  try {
    let data = await commentModel.find();

    res.status(200).json({
      success: true,
      message: "All Data comments Get.",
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

//! comment single data get
exports.singleComment = async (req, res) => {
  try {
    let { id } = req.params;
    let data = await commentModel.findById(id);

    res.status(200).json({
      success: true,
      message: "Single comment Get.",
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


//! comment single data delete
exports.deleteComment = async (req, res) => {
  try {
    let { id } = req.params;

    let data = await commentModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Comment delete successfully.",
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
