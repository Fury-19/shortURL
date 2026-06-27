// This file keeps the track of users by their respective id's!

// const sessionIdToUserMap = new Map(); -> No more Map needed now due to introduction of JWT Tokens!
const jwt = require('jsonwebtoken');

const secret = "fury$123@$";

function setUser(user) {
    return jwt.sign({
        _id: user._id,
        email: user.email,
    },
    secret
    ); // Token assigned for user which can only be modified by the one known to secret!
}

function getUser(token) {
    try {
        return jwt.verify(token, secret);
    } catch (error) {
        return null;
    }
}

module.exports = {
    setUser,
    getUser,
}