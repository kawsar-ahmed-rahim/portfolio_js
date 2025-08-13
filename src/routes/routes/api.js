const express = require("express");
const userController = require("../controllers/userController.js");
const experienceController = require("../controllers/experienceController.js");
const educationController = require("../controllers/educationController.js");
const advantageController = require("../controllers/advantageController.js");
const portfolioController = require("../controllers/portfolioController.js");
const serviceController = require("../controllers/serviceController.js");
const contactController = require("../controllers/contactController.js");
const testimonialController = require("../controllers/testimonialController.js");
const middlewares = require("../middlewares/authVerification.js");
let router = express.Router();

//! User
router.post("/register", userController.register);
router.post("/login", userController.login);
router.get("/user", middlewares, userController.user);
router.get("/logout", middlewares, userController.logout);
router.put("/update", middlewares, userController.update);

//! Experience
router.post(
  "/create-experience",
  middlewares,
  experienceController.createExperience
);
router.get("/all-experience", experienceController.allExperience);
router.get("/single-experience/:id", experienceController.singleExperience);
router.put(
  "/update-experience/:id",
  middlewares,
  experienceController.updateExperience
);
router.delete(
  "/delete-experience/:id",
  middlewares,
  experienceController.deleteExperience
);

//! Education
router.post(
  "/create-education",
  middlewares,
  educationController.createEducation
);
router.get("/all-education", educationController.allEducation);
router.get("/single-education/:id", educationController.singleEducation);
router.put(
  "/update-education/:id",
  middlewares,
  educationController.updateEducation
);
router.delete(
  "/delete-education/:id",
  middlewares,
  educationController.deleteEducation
);

//! advantage
router.post(
  "/create-advantage",
  middlewares,
  advantageController.createAdvantage
);
router.get("/all-advantage", advantageController.allAdvantage);
router.get("/single-advantage/:id", advantageController.singleAdvantage);
router.put(
  "/update-advantage/:id",
  middlewares,
  advantageController.updateAdvantage
);
router.delete(
  "/delete-advantage/:id",
  middlewares,
  advantageController.deleteAdvantage
);

//! portfolio
router.post(
  "/create-portfolio",
  middlewares,
  portfolioController.createPortfolio
);
router.get("/all-portfolio", portfolioController.allPortfolio);

router.get("/single-portfolio/:id", portfolioController.singlePortfolio);
router.put(
  "/update-portfolio/:id",
  middlewares,
  portfolioController.updatePortfolio
);
router.delete(
  "/delete-portfolio/:id",
  middlewares,
  portfolioController.deletePortfolio
);

//! service
router.post("/create-service", middlewares, serviceController.createService);
router.get("/all-service", serviceController.allService);

router.get("/single-service/:id", serviceController.singleService);
router.put("/update-service/:id", middlewares, serviceController.updateService);
router.delete(
  "/delete-service/:id",
  middlewares,
  serviceController.deleteService
);

//! testimonial
router.post(
  "/create-testimonial",
  middlewares,
  testimonialController.createTestimonial
);
router.get("/all-testimonial", testimonialController.allTestimonial);

router.get("/single-testimonial/:id", testimonialController.singleTestimonial);
router.put(
  "/update-testimonial/:id",
  middlewares,
  testimonialController.updateTestimonial
);
router.delete(
  "/delete-testimonial/:id",
  middlewares,
  testimonialController.deleteTestimonial
);

//! contact
router.post("/create-contact", contactController.createContact);
router.get("/all-contact", contactController.allContact);

router.get("/single-contact/:id", contactController.singleContact);

router.delete(
  "/delete-contact/:id",
  middlewares,
  contactController.deleteContact
);

module.exports = router;
