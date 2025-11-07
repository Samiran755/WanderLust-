const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const {isLoggedIn, isOwner,validateListing}=require("../middleware.js")
const listingController=require("../controllers/listing.js")
 const multer  = require('multer')
 const{storage}=require("../cloudconfig.js")
 const upload = multer({ storage })

// index route to show all listing & create route to add a new listing into the database--
router.route("/")
.get(wrapAsync(listingController.index))
.post(upload.single('listings[image]'),validateListing,isLoggedIn,
  wrapAsync(listingController.createListing));

  //New route to add new listings--
router.get("/new",isLoggedIn,listingController.renderNewForm);
//search--
router.get("/search",listingController.search);
//Filters---
//Trending--
router.get("/trending",isLoggedIn,listingController.trending);
//Rooms--
router.get("/rooms",isLoggedIn,listingController.rooms);
//Cities--
router.get("/cities",isLoggedIn,listingController.cities);
//Mountains--
router.get("/mountains",isLoggedIn,listingController.mountains);
//Castles--
router.get("/castles",isLoggedIn,listingController.castles);
//Pools--
router.get("/pools",isLoggedIn,listingController.pools);
//Camping--
router.get("/camping",isLoggedIn,listingController.camping);
//Farms--
router.get("/farms",isLoggedIn,listingController.farms);
//Arctic--
router.get("/arctic",isLoggedIn,listingController.arctic);
//Domes--
router.get("/domes",isLoggedIn,listingController.domes);
//Boats--
router.get("/boats",isLoggedIn,listingController.boats);

//show route to show the all details of a specific listing & update route to updating a listing  & delete route to delete a listing---
router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(upload.single('listings[image]'),validateListing,isLoggedIn,isOwner,
  wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));





//Edit route to edit a listing-=--
router.get("/:id/edit",isLoggedIn,isOwner
  ,wrapAsync(listingController.renderEditForm));





module.exports=router;

