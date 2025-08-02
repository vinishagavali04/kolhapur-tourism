const express = require('express');

const app = express();
const port = 4000

app.use(express.json())

app.get('/',(req,res)=>{
    try{
        res.status(200).json(req.headers)    
    } catch (error) {
        res.status(500).json({message:error})
    }
   
})

app.post('/',(req,res)=>{
    
    try{
        const {work,age} = req.body
    if(!work || !age){
    return res.status(400).json({message:"please fill all inputs"})
}

      res.status(200).json({success:true,work,age})  
    }catch (error){
     res.status(500).json({message: error})
}
})

app.put('/:id',(req,res)=>{
    res.json(req.params)
})

app.delete('/',(req,res)=>{
    res.json({message:"hello this is delete route"})
})



app.listen(port,()=>{
    console.log(`your server is running at ${port}`)
})
