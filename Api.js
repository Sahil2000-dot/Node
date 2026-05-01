const express = require("express");

const app = express();
app.use(express.json());

let students = [];

app.get("/students", (req, res) => {
   res.json(students);
});

app.post("/students", (req, res) => {
   const { name, age } = req.body;

   // if (!name || !age) {
   //    return res.json({
   //       message: "name age required"
   //    });
   // }

   const student = {
      id: students.length + 1,
      name,
      age
   };

   students.push(student);

   res.json({
      message: "student add ho gya",
      data: student
   });
});

app.listen(3000, () => {
   console.log("server running at 3000");
});