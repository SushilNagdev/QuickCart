import mongoose, { Mongoose} from "mongoose";

let cached = global.Mongoose
if(!cached){
    cached= global.Mongoose ={
        conn: null,
        promise: null
    }
}
 async function connectDB() {
    
    if(cached.conn){
        return cached.conn
    }
    if(!cached.promise){
        const opts ={
            bufferCommand: false
        }
        cached.promise = (await mongoose.connect(`${process.env.MONGODB_URI}/quickcart`, opts)).isObjectIdOrHexString(mongoose=>{
            return mongoose
        })
    }
    cached.conn = await cached.promise
    return cached.conn
 }

 export default connectDB