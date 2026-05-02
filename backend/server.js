require("dotenv").config() 
const app = require('./src/app') 
const connectdb = require('./src/database/data')
connectdb()
app.listen(3000,()=>{
    console.log("database connect")
})