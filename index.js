const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const getCodeSnippets = require('./controllers/CodeControllers')


const app = express()

app.use(express.json())
app.use(cors())


const connectDB = async()=>{
    const connect = await mongoose.connect(process.env.MONGO_URL,{
        // useNewUrlParser:true,
        // // useCreateIndex:true,
        // // useFindAndModify:false,
        // useUnifiedTopology:true
    })

    console.log(`Database connected successfully to ${connect.connection.host}!!!`)
}


connectDB()

app.use("/api/snippets", getCodeSnippets)


app.listen(5000,()=>{
    console.log(`Server listening on 5000!`)
})