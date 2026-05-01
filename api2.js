




const express = require("express");

const app = express();
app.use(express.json());

let students = [];

app.get("/students", (req, res) => {
    res.json(students);
});


app.post("/students", (req, res) => {

    const { name, age, className } = req.body;

    const student = {
        id: students.length + 1,
        name,
        age,
        className
    };

    students.push(student);

    res.json({
        message: "Student add ho gaya",
        data: student
    });
});

app.put("/students/:id",(req,res)=>{

    const id = parseInt(req.params.id);

    const{name,age,className} = req.body;

    const index = students.findIndex(s => s.id === id);

    if(index !== -1){
        students[index] = {
            id,
            name,
            age,
            className
        };
    

    res.json({
        message:"student update ho gyA",
        data:students[index]
    });
}else{
        res.status(404).json({
            message : "student record nh mila"
        })
    }
});



app.delete("/students/:id", (req,res)=>{

    const id  = parseInt(req.params.id);


    students.splice(id -1,1);

    res.json({
        message: "student delt  ho gya"
    })

})

app.listen(5000, () => {
    console.log("Server running on port 5000");
});