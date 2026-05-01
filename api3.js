
const express = require("express");

const app = express();

app.use(express.json());

let Data = [];

// **************************************************************
// GET ALL DATA
app.get("/Details", (req, res) => {
    res.json(Data);
});
app.head("/Details",(req,res)=>{
    res.status(200).end();
})


// app.options("/Details", (req, res) => {
//     res.set("Allow", "GET, POST, PUT, DELETE, PATCH, HEAD");
//     res.sendStatus(200);


// *******
// *******************************************************
// POST (CREATE)
app.post("/Details", (req, res) => {

    const { Name, Course, Fees, Session } = req.body;

    const Detail = {
        id: Data.length + 1,
        Name,
        Course,
        Fees,
        Session
    };

    Data.push(Detail);

    res.json({
        message: "post ho gya data",
        data: Detail
    });
});

// **************************************************************

app.put("/Details/:id", (req, res) => {

    const id = parseInt(req.params.id);
    const { Name, Course, Fees, Session } = req.body;

    const index = Data.findIndex(s => s.id === id);

    if (index !== -1) {
        Data[index] = {
            id,
            Name,
            Course,
            Fees,
            Session
        };

        res.json({
            message: "student update ho gya",
            data: Data[index]
        });
    } else {
        res.status(404).json({
            message: "student record nhi mila"
        });
    }
});

// **************************************************************

app.delete("/Details/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = Data.findIndex(item => item.id === id);

    if (index !== -1) {
        Data.splice(index, 1);

        res.json({
            message: "delete ho gya"
        });
    } else {
        res.status(404).json({
            message: "record nahi mila, delete nahi hua"
        });
    }
});




app.patch("/Details/:id", (req, res) => {

    const id = parseInt(req.params.id);
    const { Fees } = req.body;

    const index = Data.findIndex(item => item.id === id);

    if (index !== -1) {

        Data[index].Fees = Fees;   // sirf Fees update

        res.json({
            message: "Fees update ho gayi",
            data: Data[index]
        });

    } else {
        res.status(404).json({
            message: "record nahi mila"
        });
    }
});

// **************************************************************
app.listen(9000, () => {
    console.log("server run at port 9000");
});