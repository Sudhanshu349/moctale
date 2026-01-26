const Joi = require("joi");
const review = require("./models/review");

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
      title: Joi.string().required(),
      description: Joi.string().required(),
      location: Joi.string().required(),
      country: Joi.string().required(),
      price: Joi.number().required(),
  
      image: Joi.string().allow("", null),
      production: Joi.string().required(),
  
      background_image: Joi.string().allow("", null),
  
      actor_image: Joi.string().allow("", null),
      actor1_name: Joi.string().required(),
  
      actor2_image: Joi.string().allow("", null),
      actor2_name: Joi.string().required(),
    }).required(),
  });
  

module.exports.reviewSchema=Joi.object({
    review:Joi.object({
        rating:Joi.number().required().min(1).max(5),
        comment:Joi.string().required(),
    }).required(),
});