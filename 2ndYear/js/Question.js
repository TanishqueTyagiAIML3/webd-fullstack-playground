// // // let evnt=require("events")
// // // let obj=new evnt()
// // // let name='Tanishque Tyagi'
// // // let roll=25003215300208n
// // // obj.on('studentRegistered',()=>{
// // //     console.log(`Student Name : ${name}`)
// // //     console.log(`Student rollno ${roll}`)
// // // })
// // // obj.emit('studentRegistered')

// // console.log("Hello My name is Console")
// // setImmediate(()=>{
// //     console.log("Tick TIck")
// // })
// // setTimeout(()=>{console.log("Over")},5000)
// // process.nextTick(()=>{console.log("Sarthak")})

// let obj=require('fs')
// obj.writeFile('student.txt','Name-Tanishque Tyagi , ROll.no-2500321530208',(err)=>{console.log(err)})
// obj.appendFile('student.txt','Hello',(err)=>{console.log(err)})
// setTimeout(()=>{obj.readFile('student.txt','utf8',(err,data)=>{
//     if(!err)
//         console.log(data)
// })},5000)
let obj=require('fs')
obj.writeFile('notice.txt','Notice-Tommorow is Holiday',((err)=>{
    if(err)
        console.log("Error")
}))
obj.readFile('notice.txt','utf8',(err,data)=>{
    if(err)
        console.log("Error")
    else
        console.log(data)
})
obj.appendFile('notice.txt','Addition',(err)=>{
    if(err)
    console.log("error")
})
