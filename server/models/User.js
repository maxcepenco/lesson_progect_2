const mongoose = require('mongoose');

const { Schema, model } = mongoose;

const User = new Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, },
    diskSpace: { type: Number, default: 0 },
    usedSpace: { type: Number, default: 0 },
    avatar: { type: String },
    files: [{ type: Schema.Types.ObjectId, ref: 'File' }]
})

module.exports = mongoose.model("User", User);