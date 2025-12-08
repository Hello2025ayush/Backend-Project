import mongoose from 'mongoose';

async function connectDB(){
    try {
        
        
        const connectionInstance = await mongoose.connect(`${process.env.DATABASE_URI}/${process.env.DB_NAME}`);   // this has to be a string to be passed AND .env has by default everything stored as a string     
        

        // mongoose.connect() returns an object;  (for debugging where db is connected)
        // connectionInstance.connection        --> gives current connection
        // connectionInstance.connection.name   --> gives db name
        // connectionInstance.connection.host   --> gives host name
        // connectionInstance.connection.port   --> port 

        
        console.log(`Connected with database Succesfully !!! to:: ${connectionInstance.connection.name}`);
        
    } catch (error) {

        console.log("Error ::: ", error);
        // now as error caught process.exit(1)  means stop the whole programm 1 ==> due to failure, 0 ==> due to success/completion
        process.exit(1);
    }
}

export default connectDB;


/// u r seeing that .connect(`` if u add /db1) then what it does
// okay so if u do dbURI/something --> then it connects to "something" if it doesnt exist it creates it;

// await mongoose.connect() --> returns an OBJECT (yes!!) which has property stored for where db is connected