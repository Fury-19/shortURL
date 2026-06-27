// A model file for user authentication!! => This also creates our collection needed for authentication in our mongoDB!

const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    }
},
{ timestamps: true }
);

const User = mongoose.model('user', userSchema);

module.exports = User;