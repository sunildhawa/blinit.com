const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const server = express();

server.use(express.json());
server.use(cors());


const studentsSchema = mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number },
  email: { type: String, required: true, unique: true },

  status: {
    type: String,
    enum: ["active", "pending", "inactive"],
    default: "pending",
  },
});

const studentData = new mongoose.model("StudentData", studentsSchema)


server.get("/student", async(req, res) => {

  const data = await studentData.find()
  res.json(data);
});

server.post("/students", async (req, res) => {
  const { name, age, email } = req.body;

  try {
    const student = await studentData.create({ name, age, email });
    res.status(201).json({ message: "Student Saved", student });
  } catch (err) {
    res.status(400).json({ message: "Email already exists" });
  }
});

//update
// STATUS CHANGE
server.put("/status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedUser = await studentData.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Status updated successfully",
      data: updatedUser,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

//delete

server.delete("/delete/:id", async(req,res)=>{
  const data = await studentData.findByIdAndDelete(req.params.id)

  if(!data){
    return res.status(404).json({message: "User not found!"})
  }
  res.json({message:"Data Deleted!", data: data})
})
mongoose.connect("mongodb://localhost:27017/admin")
.then(()=> console.log("Database Connect.."))
.catch((err)=> console.log(err))

server.listen(5000, () => {
  console.log("Server Started!");
});
