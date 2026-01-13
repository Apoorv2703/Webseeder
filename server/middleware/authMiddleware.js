let jwt = require("jsonwebtoken")
let User = require("../Model/authModel.js")



let protect = async (req, res, next) => {

    try {
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            let token = req.headers.authorization.split(" ")[1]
            let decoded = jwt.verify(token , process.env.JWT_SECRET)
           let user = await User.findById(decoded.id).select("-password")

           if(!user){
            res.status(400).json({
                message : "Invalid User Token"
            })
           }else{
            req.user = user
             next()
           }
            
            
           
        }else{
            res.status(404).json({
            message: "unauthorised access"
        })


        }




    } catch (error) {

        res.status(404).json({
            message: "unauthorised access"
        })

    }


}


module.exports = protect