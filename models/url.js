const mongoose = require("mongoose")

const urlSchema = mongoose.Schema({
    shortId: {
        type: String,
        required: true,
        unique: true,
    },
    redirectUrl: {
        type: String,
        required: true,
    },
    visitHistory: [{ timestamp: { type: Number } }],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users", // This line helps in making short URL's visible to respective user only who created it!
    }
},
{ timestamps: true }
)

const URL = mongoose.model("url", urlSchema);

module.exports = URL;