const mongoose = require('mongoose');
 const mongoURI = "mongodb://localhost:27017/inotebook"
 const connectTOMongo = async () => {
    await mongoose.connect(mongoURI);
    console.log("Mongoose connected successfully");
};


 module.exports = connectTOMongo;