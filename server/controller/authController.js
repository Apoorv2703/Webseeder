let User = require("../Model/authModel.js")
let bcrypt = require("bcryptjs")
let jwt = require("jsonwebtoken")

let registerUser = async (req, res) => {
    try {
        let { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill all details"
            })
        }

        let userExist = await User.findOne({ email })
        if (userExist) {
            return res.status(400).json({
                message: "User already exists"
            })
        }

        let salt = bcrypt.genSaltSync(10)
        let hashedPassword = bcrypt.hashSync(password, salt)

        let registeredUser = await User.create({
            name,
            email,
            password: hashedPassword
        })

        if (!registeredUser) {
            return res.status(404).json({
                message: "User not registered"
            })
        }

        res.status(201).json({
            _id: registeredUser._id,
            name: registeredUser.name,
            email: registeredUser.email,
            refreshToken: generateRefreshToken(registeredUser._id)
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

let loginUser = async (req, res) => {
    try {
        let { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: "Invalid credentials"
            })
        }

        let loggedinUser = await User.findOne({ email })

        if (loggedinUser && await bcrypt.compare(password, loggedinUser.password)) {
            return res.status(200).json({
                _id: loggedinUser._id,
                name: loggedinUser.name,
                email: loggedinUser.email,
                refreshToken: generateRefreshToken(loggedinUser._id)
            })
        } else {
            return res.status(401).json({
                message: "Invalid credentials"
            })
        }

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

let privateController = (req, res) => {
    res.json({
        user: req.user,
        message: "I am a private route (only authorized users can access me)"
    })
}




let generateRefreshToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    )
}

module.exports = {
    registerUser,
    loginUser,
    privateController
}
