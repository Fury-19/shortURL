const express = require("express");
const path = require("path");
const cookieParser = require('cookie-parser');
const { restrictToLoggedInUserOnly, checkAuth } = require('./middleWare/auth')

const PORT = 8000;

const { connectToMongoDB } = require("./connection")

const app = express();
const URL = require("./models/url")

const urlRoute = require('./Routes/url')
const staticRoute = require("./Routes/staticRouter")
const userRoute = require('./Routes/user')

// MongoDB Connection!
connectToMongoDB(process.env.MONGO_DB ?? "mongodb://127.0.0.1:27017/short-url")
.then(() => console.log("MongoDB Connected!"));

// View Engine Setup Of EJS!
app.set("view engine", 'ejs'); // To make ejs handle the UI of the page 
// The below statement actually sets the view setting to the path of view template which implements the UI at frontend!
app.set('views', path.resolve('./views')); // Sets the directory where express looks for the view template!

// MiddleWare Plugin's!
app.use(express.json()); // Converts the data to JSON format!
app.use(express.urlencoded({ extended: false })); // Handle's the data coming from a form located at frontend!
app.use(cookieParser()); // Handle's parsing of cookies!

// UI using Server Side Rendering!!
// Actually no need of below .get() code as it is handled by staticRoute implemented further in the code!
app.get("/test", async (req, res) => {
    const allUrls = await URL.find({})

    // We can also send the variable data like this with .render!
    return res.render('home', { // Server renders the html in 'home' directory
        urls: allUrls,
    });
})

// Routes!
app.use("/url", restrictToLoggedInUserOnly, urlRoute); // middleWare implemented for user authenticaton!

app.use('/user', userRoute);

app.use("/", checkAuth, staticRoute)

app.get('/url/:shortId', async (req, res) => { // This helps in redirecting the user to redirectUrl and also increment it's visitHistory data!
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        {
            shortId,
        },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                }
            }
        }
    )
    res.redirect(entry.redirectUrl)
})

// Server Start!
app.listen(PORT, () => console.log(`Server Started At PORT:${PORT}`));