let obj=require('events')
let ob=new obj();
ob.on('Tanishque',()=>{console.log("Hello")})
ob.emit('Tanishque')
class hello{
    obj=[1,3,45]
    letsee=()=>{
        console.log(this.obj)
    }
}
let k=new hello()
k.letsee()
setTimeout(()=>{console.log("Hello")},5000)
process.nextTick(()=>{console.log("Tanishque")})
setImmediate(()=>{console.log("Anita")})
let server=require('http')
let peak=server.createServer((req,res)=>{
    res.writeHead(200,{'content-type':'text/html'})
    res.end("<img src='https://tigerweb.towson.edu/plupin1/images/tom-and-jerry.jpeg'></img>")
})
peak.listen(4000,()=>{console.log('http://localhost:4000')})