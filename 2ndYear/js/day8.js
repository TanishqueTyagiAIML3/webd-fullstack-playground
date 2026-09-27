// const Tanishque=require("events")// requuire()->fetch events->module 
// let obj=new Tanishque()
// obj.on('greet',(name )=>{
//     console.log("Hello bhai", name)
// })
// obj.emit('greet',"Aiml")
// const Tanishque= require("events")
// let obj2=new Tanishque()
// obj2.on('Btw lecture',()=>{
//     console.log("I go to drink")
// })
// obj2.emit('Btw lecture')
// const Sidd=require("events")
// class pek extends Sidd{
//     A(){
//         this.emit('A')
//     }
// }
// const obj=new pek()
// obj.on('A',()=>{
//     console.log("Button has been triggered at abcs")
//     console.log('Button')
// })
// obj.A()
// setTimeout(()=>{
//     console.log("timeout")
// },2000)
// setImmediate(()=>{
//     console.log("Imediate")
// })
// process.nextTick(()=>{
//     console.log("Next Tick")
// })
const name=require("fs")
name.writeFile('Name.txt',"My name is Tanishque",(err)=>{
    if(err)
        console.log("err")
    else
        console.log("File created")
})
name.appendFile('Name.txt',"Classmate -> Siddharth",(err)=>{
    if(!err)
        console.log("Update")
    else
        console.log("error")
})
name.readFile('Name.txt','utf8',(err,data)=>{
    if(err)
        console.log("error")
    else
        console.log(`File is ${data}`)
})
// name.unlink("Name.txt",(err)=>{
//     if(err)
//         console.log("Error")
//     else
//         console.log("Not Error")
// })