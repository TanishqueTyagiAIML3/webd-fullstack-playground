const express=require('express')
const fs=require('fs')
const app=express()
app.get('/',(req,res)=>{
    fs.readFile(__dirname + '/pages/home.html','utf8',(err,data)=>{res.send(data)})
})
app.get('/about',(req,res)=>{
    fs.readFile(__dirname + '/pages/about.html','utf8',(err,data)=>{
        res.send(data);
})
})
app.get('/contact',(req,res)=>{
    fs.readFile(__dirname+'/pages/contact.html','utf8',(err,data)=>{
        res.send(data)
    })
})
app.listen(5000,()=>{
    console.log('Server runn at http://localhost:5000')
})