const mongoose=require("mongoose");
const Listing=require("../models/listing.js")
const data=require("./data.js");

//Connecting to Database---
  let mongo_url="mongodb://127.0.0.1:27017/WanderLust";
  async function main(){
   await mongoose.connect(mongo_url);
   
  }
  main()
  .then((req,res)=>{
    console.log("Connected to DB");
  })
  .catch((err)=>{
    console.log(err);
  })
  const initDb=async ()=>{
       await Listing.deleteMany({});//Deleting initial data 
       const Alldata= data.map((obj)=>({...obj, owner:"690269e036f2f892d12b9aa4"}));
       await Listing.insertMany(Alldata);
       console.log("Data was saved")
  }
  initDb();