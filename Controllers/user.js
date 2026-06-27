// Routes Handling functions!!
const User = require('../models/user')
const { v4: uuidv4 } = require('uuid')
const { getUser, setUser } = require('../service/auth')

async function handleUserSignUp (req, res) {
    const { name, email, password } = req.body;
    const user = await User.create({
        name,
        email,
        password,
    });
    return res.redirect('/');
}
async function handleUserLogin (req, res) {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) return res.render('login', {
        error: 'Invalid Credentials!'
    })

    // Used for user authentication e.g: The user is unable to visit some pages without logging In!
    // const sessionId = uuidv4();
    // setUser(sessionId, user);/
    // res.cookie("uid", sessionId)
    // return res.redirect('/');

    // No more needed above code since we are now using JWT Tokens!

    // IMPORTANT => We can also pass the time after which the cookie will expire!
    // Example: As we logout of some sites automatically after some time!

    // If we use response for uer authentication then below code!
    const token = setUser(user);
    return res.json({ token });

    // Instead of uid we will now be using tokens!
    // const token = setUser(user); // Remove comment if you need to use cookie to authenticate user!!
    // res.cookie("uid", token) // Remove comment if you need to use cookie to authenticate user!!
    // We can also pass the domain for which the cookie is made as given below:-
    // Like this we can only use the cookies for a particular domain i.e:cookies are domain specific! -> ***IMPORTANT***
    // res.cookie("uid", token, {
    //     domain: "www.google.com", 
    // })
    res.redirect('/');
}

module.exports = {
    handleUserSignUp,
    handleUserLogin,
}