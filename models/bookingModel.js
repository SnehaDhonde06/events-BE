const { MongoClient, ObjectId } = require("mongodb");


let url  = process.env.MONGO_URL
let getAllBooking =(res) =>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let coll = db.collection("events");
    coll.find().toArray()
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}


let addBooking = (obj,res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let coll = db.collection("events");
    coll.insertOne(obj)
    .then((result)=>res.send(result))
    .catch((err)=>res.status(500).send(err))
    .finally(()=>client.close())
}



let updateBooking = (id,data,res) =>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let coll = db.collection("events");
    //id dena hai
    //data dena hai
    coll.updateOne({_id : new ObjectId(id)},{$set:data})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
    
}

let deleteBooking = (id,res) =>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let coll = db.collection("events");
    coll.deleteOne({_id : new ObjectId(id)})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
    
}



module.exports = { addBooking , getAllBooking , updateBooking,deleteBooking};
