const Listing=require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken:mapToken });



// index ------
module.exports.index=async (req,res)=>{
  const AllListings= await Listing.find({});
  res.render("listings/index.ejs",{AllListings});
}

module.exports.renderNewForm=(req,res)=>{
   
  res.render("listings/new.ejs");
}
// show ------
module.exports.showListing=async (req,res)=>{
  let {id}=req.params;
  const listing=await Listing.findById(id).populate({path:"reviews",populate:{path:"author",},}).populate("owner");
  if(!listing){
       req.flash("error","Listing you are trying to reach does not exist!");
     res.redirect("/listings");
  }else{
    res.render("listings/show.ejs",{listing});
  }
  
}
// create ------
module.exports.createListing=async(req,res,next)=>{ 
 let response=await geocodingClient.forwardGeocode({
  query: req.body.listings.location,
  proximity: [-95.4431142, 33.6875431],
  limit:1,
})
  .send()
  

  let url=req.file.path;
  let filename=req.file.filename;
  const listing=req.body.listings;
  let newListing=new Listing(listing);
  newListing.category=listing.category;
  newListing.owner=req.user._id;
  newListing.image={url,filename};
  newListing.geometry=response.body.features[0].geometry;
   await newListing.save();
   req.flash("success","New Listing Added!");
  res.redirect("/listings")

}
// edit ------
module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
  const listing=await Listing.findById(id);
  if(!listing){
       req.flash("error","Listing you are trying to reach does not exist!");
     res.redirect("/listings");
  }else{
    let originalImageUrl=listing.image.url;
    originalImageUrl= originalImageUrl.replace("upload","/upload/w_150,h_100")
  res.render("listings/edit.ejs",{listing,originalImageUrl})
  }
}
// update ------
module.exports.updateListing=async(req,res)=>{
  let {id}=req.params;
  let listing=await Listing.findByIdAndUpdate(id,{...req.body.listings});//  deconstructing req.body.listings  
  if(typeof req.file !="undefined"){
    let url=req.file.path;
  let filename=req.file.filename;
  listing.image={url,filename};
  await listing.save();
  }
 
     req.flash("success","Listing Updated!");

  res.redirect(`/listings/${id}`);
}
// delete ------
module.exports.destroyListing=async(req,res)=>{
  let {id}=req.params;
  let deleteListing=await Listing.findByIdAndDelete(id);
  console.log(deleteListing);
     req.flash("success","Listing Deleted!");

  res.redirect("/listings");
}
//search--
module.exports.search = async (req, res) => {
  try {
    let place = req.query.place?.trim() || "";
    let searchListings = await Listing.find({
      location: { $regex: place, $options: "i" },
    });
   if(searchListings.length==0){
     req.flash("error","No Listing Present!!  Try In Other Places!!");

  res.redirect("/listings");
   }else{
     res.render("listings/search.ejs",{searchListings});
   }
   
  } catch (err) {
    console.error(err);
    res.status(500).send("Error while searching");
  }
};


//trending-
module.exports.trending=async(req,res)=>{
 let trendingListings=await Listing.find({category:"Trending"});
 res.render("filters/trending.ejs",{trendingListings});
}
//Rooms-
module.exports.rooms=async(req,res)=>{
 let roomsListings=await Listing.find({category:"Rooms"});
 res.render("filters/rooms.ejs",{roomsListings});
}
//Iconic Cities-
module.exports.cities=async(req,res)=>{
 let citiesListings=await Listing.find({category:"Iconic Cities"});
 res.render("filters/cities.ejs",{citiesListings});
}
//Mountains-
module.exports.mountains=async(req,res)=>{
 let mountainsListings=await Listing.find({category:"Mountains"});
 res.render("filters/mountains.ejs",{mountainsListings});
}
//Castles-
module.exports.castles=async(req,res)=>{
 let castlesListings=await Listing.find({category:"Castles"});
 res.render("filters/castles.ejs",{castlesListings});
}
//Amazing Pools-
module.exports.pools=async(req,res)=>{
 let poolsListings=await Listing.find({category:"Amazing pools"});
 res.render("filters/pools.ejs",{poolsListings});
}
//Camping-
module.exports.camping=async(req,res)=>{
 let campingListings=await Listing.find({category:"Camping"});
 res.render("filters/camping.ejs",{campingListings});
}
//Farms
module.exports.farms=async(req,res)=>{
 let farmsListings=await Listing.find({category:"Farms"});
 res.render("filters/farms.ejs",{farmsListings});
}
//Arctic-
module.exports.arctic=async(req,res)=>{
 let arcticListings=await Listing.find({category:"Arctic"});
 res.render("filters/arctic.ejs",{arcticListings});
}
//trending-
module.exports.domes=async(req,res)=>{
 let domesListings=await Listing.find({category:"Domes"});
 res.render("filters/domes.ejs",{domesListings});
}

//Boats-
module.exports.boats=async(req,res)=>{
 let boatsListings=await Listing.find({category:"Boats"});
 res.render("filters/boats.ejs",{boatsListings});
}