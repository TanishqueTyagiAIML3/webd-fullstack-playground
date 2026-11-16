const A= require('http')
const Server=A.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/html"})
    res.end('<h1><input type="text"><button>CLick Me</button></h1>')
})
Server.listen(5000,()=>{ 
    console.log("Hello server is run on http://localhost:5000")
})