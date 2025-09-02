const { UserSchema } = require("../Models/UserSchema");
const bcrypt = require("bcryptjs");
const { jwtAuthMiddleware, generateToken, verifyToken } = require('../jwt')

exports.store = async (req, res) => {
    try {
        console.log("Register route hit", req.body);

        const { firstName, lastName, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        // the hashed password is stored in the database and contains hashed password and salt
        console.log("Hashed password:", hashedPassword);

        const userData = await UserSchema.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            role: 'user' // Default role
        });

        // Method - 1 : the user data is stored in the database and contains user id and email 
        const token = generateToken({ id: userData._id, email: userData.email });
        // the token is generated and contains user id and email
        console.log("Token generated:", token);

        // Return user data without password
        const userResponse = {
            _id: userData._id,
            firstName: userData.firstName,
            lastName: userData.lastName,
            email: userData.email,
            role: userData.role
        };

        res.status(200).json({ 
            token: token, 
            user: userResponse,
            message: "User created successfully" 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAll = async (req, res) => {
    try {
        const users = await UserSchema.find({}).select('-password');
        res.json(users);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.login = async (req, res) => {
    console.log("Login route hit", req.body);
    const { email, password } = req.body;
    // Check if user exists
    await UserSchema.findOne({ email })
        .then((user) => {
            if (!user) {
                // return res.status(404).json({ message: "User not found" });
                return res.json({ message: "User not found" });
            }

            // Check if password is correct using bcrypt
            // bcrypt.compare(password, user.password).then((isMatch) => {
            //     if (isMatch) {
            //         return res.status(200).json({ message: "Login successful" });
            //     } else {
            //         return res.status(401).json({ message: "Password is incorrect" });
            //     }
            // });

            // Check if password is correct using jwt
            const isMatch = bcrypt.compareSync(password, user.password);
            if (isMatch) {
                const token = generateToken({ id: user._id, email: user.email });
                
                // Return user data without password
                const userResponse = {
                    _id: user._id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    role: user.role
                };
                
                return res.status(200).json({ 
                    token: token, 
                    user: userResponse,
                    message: "Login successful" 
                });
            } else {
                return res.status(401).json({ message: "Password is incorrect" });
            }
        })
        .catch((err) => {
            console.error("Error during login:", err);
            return res.status(500).json({ message: "Internal server error" });
        });
};

exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, email, password } = req.body;
        console.log("Update route hit", firstName, lastName, email, password + " id : " + id);

        const updateData = { firstName, lastName, email };
        if (password) {
            updateData.password = await bcrypt.hash(password, 10);
        }

        const updatedUser = await UserSchema.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await UserSchema.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
