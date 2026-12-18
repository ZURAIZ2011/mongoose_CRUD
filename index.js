import express from "express"
import mongoose, { model, Schema } from "mongoose"
import "dotenv/config"
const app = express()
const port = 3000
app.use(express.json())

import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

 MONGO_URI = "mongodb+srv://muhammadzuraiz3579_db_user:babar123@zuraiz.lbduwge.mongodb.net/management"

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });





// schema 
// const studentSchema = new mongoose.Schema(
//   {
//     name : String ,
//     age : Number ,
//     fee : Number ,
//     email : String
//   }
// )


const staffSchema = new mongoose.Schema(
  {
    name: String,
    age: Number,
    salary: Number,
    work: String
  }
)











// model 

// const student = mongoose.model("student" , studentSchema)
//  http method
// app.post("/create" , async (req , res) => {
//   const data = await student.create({
//     name : "ali" , 
//      age : 11 ,
//     fee : 2000 ,
//     email : "ali@gmail.com"
//   })
//          console.log(data);

// })


const staff = mongoose.model("staff", staffSchema)

// hhtp methods 



// create 
app.post("/createStaff", async (req, res) => {

  const newStaff = await staff.create(req.body)
  res.json(newStaff)
})




// update 
app.put("/updateStaff/:id", async (req, res) => {

  let id = req.params.id
  const update = await staff.findByIdAndUpdate(id, req.body)

  res.json(update)
})




// delete 

app.delete("/deleteStaff/:id", async (req, res) => {

  let id = req.params.id
  const cut = await staff.findByIdAndDelete(id)


})



// get

app.get("/Staff", async (req, res) => {

  const data = await staff.find()
  res.json(data)
})




// get by name

app.get("/Staff/:salary", async (req, res) => {

  const data = await staff.findOne(
    { salary: req.params.salary }
  )
  res.json(data)
})



//  get by id 
app.get("/staff/:id", async (req, res) => {

  let id = req.params.id

  const data = await staff.findById(id)
  res.json(data)
})












app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})