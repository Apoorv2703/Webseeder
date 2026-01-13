let express = require("express")
const connectDb = require("./dbConfig/dbConfig.js")

require('dotenv').config()

let app = express()

let PORT = process.env.PORT || 2000

connectDb()

app.use(express.json())
app.use(express.urlencoded())

app.listen(PORT , ()=>{
    console.log(`server is running on ${PORT} `);
    
})

app.use("/api/auth" , require("./Router/authRoutes"))




