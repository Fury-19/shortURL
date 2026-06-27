const { getUser } = require("../service/auth")

async function restrictToLoggedInUserOnly(req, res, next) {
    // Other method to authorize the user using response but not cookies:-) Better is cookie method!
    // Standard way to use this method!
    // Token gets stored in a header's property -> 'Authorization' :-)

    // const userUid = req.headers["authorization"]
    
    if (!userUid) return res.redirect('/login');
    // const token = userUid.split('Bearer ')[1]; // Bearer is term used to represent Token authorization!
    // const user = getUser(token);
    
    const userUid = req.cookies?.uid;

    const user = getUser(userUid); // This line verifies if the user is valid or not by usung jwt.verify() :-)
    
    if (!user) return res.redirect('/login');

    req.user = user; // This statement helps the all next routes or middleware plugin's to get to know about the user information!
    next();
}

async function checkAuth(req, res, next) {
    // Below some code is for token authentication for user!
    // const userUid = req.headers["authorization"]
    // const token = userUid.split('Bearer ')[1];
    // const user = getUser(token);

    const userUid = req.cookies?.uid;

    const user = getUser(userUid);

    req.user = user; // This statement helps the all next routes or middleware plugin's to get to know about the user information!
    next();
}

module.exports = {
    restrictToLoggedInUserOnly,
    checkAuth
}