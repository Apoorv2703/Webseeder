const {  mongoose } = require("mongoose")

let connectDb = async()=>{
    try {
        let conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`Db connection success : ${conn.connection.name}`);
        
        
    } catch (error) {
        console.log("Db connection lost");
        
        
    }
}

module.exports = connectDb