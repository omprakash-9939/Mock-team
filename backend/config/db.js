// import mongoose from "mongoose";

// mongoose.connect(process.env.MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// }).then(() => console.log('MongoDB connected'))
//   .catch(err => console.error(err));

import mongoose from "mongoose";

const connectToMongoDB= async()=>{
    mongoose.connection.on('connected',()=>{
        console.log("MongoDB is connected")
    })
    await mongoose.connect(`${process.env.MONGO_URI}/mocktest`);
}
export default connectToMongoDB;
