class inh{
     obj={
        'name':['Tanishque','Sarthak','Hello'],
        'id':[13,13,42],
    }
}
class hello extends inh{
    static count=0
    static show(){
        console.log("My name is raju")
        hello.count=hello.count+1
        console.log(hello.count)
    }
    detail(){
        console.log(this.obj.name[0])
        console.log(this.obj.id[0])
        hello.show()
    }
}
let ob=new hello()
let ob2=new hello()
ob.detail()
ob2.detail()