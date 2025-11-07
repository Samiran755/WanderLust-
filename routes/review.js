const express=require("express");
const router=express.Router({ mergeParams: true });
const wrapAsync=require("../utils/wrapAsync.js");
const {validateReview, isLoggedIn, isReviewAuthor}=require("../middleware.js");
const reviewController=require("../controllers/review.js")



//Post route to add a review in a particular listing
router.post("/",isLoggedIn,validateReview, wrapAsync(reviewController.createReview));

//Delete route to delete a review---
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));
module.exports=router;
