// let evnt=require("events")
// let obj=new evnt()
// let name='Tanishque Tyagi'
// let roll=25003215300208n
// obj.on('studentRegistered',()=>{
//     console.log(`Student Name : ${name}`)
//     console.log(`Student rollno ${roll}`)
// })
// obj.emit('studentRegistered')

console.log("Hello My name is Console")
setImmediate(()=>{
    console.log("Tick TIck")
})
setTimeout(()=>{console.log("Over")},5000)
process.nextTick(()=>{console.log("Sarthak")})