const express = require("express")
const app = express()

app.set("view engine", "ejs")

const students = [
    {
        id: 1,
        name: "Rahul Sharma",
        course: "MERN Stack",
        age: 22,
        feesPaid: true,
        marks: 85
    },
    {
        id: 2,
        name: "Priya Verma",
        course: "UI/UX Design",
        age: 21,
        feesPaid: false,
        marks: 45
    },
    {
        id: 3,
        name: "Aman Gupta",
        course: "MERN Stack",
        age: 24,
        feesPaid: true,
        marks: 32
    }
];

//dashboard route
app.get("/",(req, res)=>{
    
    const totalstudent = students.length
    const paidstudent = students.filter(students => students.feesPaid === true).length
    const pendingstudent = students.filter(students => students.feesPaid === false).length
    res.render("dashboard",{
        totalstudent: students,
        paidstudent:paidstudent,
        pendingstudent:pendingstudent
    })

})

// students route 
app.get("/students",(req, res)=>{
   
   res.render("students",{
      students: students
   })
})

app.listen(3000,()=>{
    console.log("this server is running on 3000 port");
    
})