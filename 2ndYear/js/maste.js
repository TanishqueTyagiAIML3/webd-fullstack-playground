// const { resolve } = require("node:dns")

// class name{
//     val=""
//     constructor(v)
//     {
//         this.val=this.val.concat(v)
//     }
//     static show(){
//         console.log('vikas')
//     }
// }
// class obj extends name{
//     constructor(n){
//         super(n)
//         console.log(this.val.toLowerCase().length)
//         name.show()
//     } 
//     p(){
//         let arr=[1,3,4]
//         let lst=[]
//         arr.forEach((val)=>{
//             lst.push(val+3)
//         })
//         return lst
//     }
// }
// let k=new obj("Tanishque Tyagi")
// console.log(k.p())
// let arr=[1,2,3]
// arr.splice(0,2,[2,3])
// arr.unshift(3)
// console.log(arr.toString())
// let objs={
//     arr:[1,2,3],
//     'map':[1,2,3].map((val)=>{return val*2}),
//     'functions':hello,
// }
// function hello(){
//     console.log("My name is ",this.name)
// }
// objs.name="Tanishque"
// objs.functions()
// console.log(objs['map'])
// let kat={
//     'frined':show,
//     'dhoom':function(){
//         console.log("Hello My friends")
//         this.frined()
//     },
// }
// function show(){
//     lst=['sarthak','charu','shubham']
//     str=""
//     lst.forEach((val)=>{
//         (str=str.concat(val).concat(" "))
//     })
//     console.log(str)
// }
// console.log(kat.__proto__)
// var peter=new Promise((resolve,reject)=>{
//     let val=[2,3,5]
//     let boll=false
//     for(let i of val)
//     {
//         if(i%2==0)
//         boll=true    
//     }
//     if(boll)
//         resolve("Even")
//     else 
//         reject('Odd')
// }).then((err)=>{
//     console.log(`${err} unique`)
// })
// const { rejects } = require('assert')
// const { resolve } = require('dns')
// var evnt=require('events')
// evnt=new evnt()
// evnt.on('AIML',(AIML)=>{
//     console.log("My name is ",AIML)
// })
// evnt.emit('AIML','Utkarsh')
// let obj_ts={
//     names:['Tanishque','Sarthak'],
//     func:sir
// }
// function sir(){
//     for(let i of this.names)
//     console.log("My name is ",i)
// }
// obj_ts.func()
// class HAZEL extends require('events'){
//     sum(){
//         this.emit('sums',12,13)
//     }
// }
// let obj=new HAZEL()
// obj.on('sums',(a,b)=>{
//     console.log(a+b)
// })
// obj.sum()
// setTimeout(()=>{console.log("Hello")},10000)

// setImmediate(()=>{console.log("tabish")})
// process.nextTick(()=>{
//     console.log("next tick")
// })
// const prom=new Promise((resolve,rejects)=>{
//     resolve("|Yup")
// }).then((val)=>{console.log(val)})
// let files=require('fs')
// files.writeFile('Tanishque.txt','My name is Tanishque Tyagi',(err)=>{
//     if(err)
//         console.log(err)
// })
// files.readFile('Tanishque.txt','utf8',(err,data)=>{
//     daas=(err)?false:true
//     if(daas)
//         console.log(data)
// })
// files.appendFile('Tanishque.txt',"Your name is Rahul",(err)=>{console.log(err)})
// setTimeout(()=>{
//     files.unlink('Tanishque.txt',(err)=>{
//         if(err)
//             console.log(err)
//     })
// },12000)
function parv(...num)
{
    num.splice(0,2,"Tanishque")
    for(let i of num)
        console.log(i)
}
parv(2,3,4)