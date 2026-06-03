const mongoose = require("mongoose");
const blogModel = require("../models/blogModel");

//! blog create
exports.createBlog = async (req, res) => {
  try {
    let { title, category, img, description, shortDescription } = req.body;

    let data = await blogModel.create({
     title, category, img, description, shortDescription
    });

    res.status(200).json({
      success: true,
      message: "Blog create successfully.",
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

//! blog get all with pagination
exports.allBlog = async (req, res) => {
  try {

    let pageNo = Number(req.params.pageNo)
    let perPage = Number(req.params.perPage)

    let skipRow = (pageNo - 1) * perPage

    let sortStage = {createdAt :  -1}

    let facetStage = {
      $facet : {
        totalCount : [{$count : 'count'}],
        blogs:[
            {
              $sort : sortStage
            },
            {
              $skip  : skipRow
            },
            {
              $limit : perPage
            },
            {
              $project : {
                title:1, img : 1, category : 1, shortDescription: 1
              }
            }
        ]
      }
    }

    let blogs = await blogModel.aggregate([facetStage])

    console.log(blogs);

    res.status(200).json({
      success: true,
      message: "All Data blog Get.",
      data:blogs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};

//! blog single data get
exports.singleBlog = async (req, res) => {
  try {
    let { id } = req.params;

    let matchStage = { $match : {_id : new mongoose.Types.ObjectId(id)} }
    let joinStage = {
      $lookup : {
        from : 'comments',
        localField : '_id',
        foreignField : 'blogID',
        as: 'comments'
      }
    }

    let project = {
      $project : {
        title: 1,
        category: 1,
        img: 1,
        description: 1,
        createdAt: 1,
        comments: 1,
      }
    }

      let data = await blogModel.aggregate([
        matchStage,
        joinStage,
        project

      ])




    res.status(200).json({
      success: true,
      message: "All Data Blog Get.",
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

//! blog single data update
exports.updateBlog = async (req, res) => {
  try {
    let { id } = req.params;
    let { title, category, img, description, shortDescription } = req.body;
    let data = await blogModel.findByIdAndUpdate(
      id,
      { title, category, img, description, shortDescription },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Blog update successfully.",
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

//! blog single data delete
exports.deleteBlog = async (req, res) => {
  try {
    let { id } = req.params;

    let data = await blogModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Blog delete successfully.",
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
