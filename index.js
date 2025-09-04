const express = require('express')
const app = express()

// data format middleware
app.use(express.json())

let products=[
    {
      productId: 1,
      productName:  "Veg Rolls",
      description: "Good for vegetarians",
      Stock: true
    },
    {
      productId: 2,
      productName:  "Chicken manchuria",
      description: "Preferred by Non Vegetarians",
      Stock: true
    },
    {
      productId: 3,
      productName: "Noodles",
      description: "Comes under Snacks",
      Stock: false
    }
  ]


app.get("/",(req,res)=>{
    res.send(products)
})

app.get("/:id",(req,res)=>{
    let id = req.params.id
     let singleproduct = products.find((product)=>product.productId == id)
     res.send(singleproduct)
})


app.post("/",(req,res)=>{
    let newproduct = req.body
    console.log(newproduct)
    products.push(newproduct)
    res.send({message:"product added successfully",products:newproduct})
})

  app.patch("/:id",(req,res)=>{
    let id = req.params.id
    let description = req.body.description
    products[id-1].description = description
    res.send(products)
  })

 app.delete("/:id",(req,res)=>{
    let id = req.params.id

    products = products.filter(product=>product.productId != id)
      
    res.send("data  is deleted using id")
})

// creating server
app.listen(7000,()=>{
    console.log("server is running at port 7000")
})