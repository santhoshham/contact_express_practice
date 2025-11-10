const moongoose = require('mongoose');

const connectDb = async () => {
    try {
        const connect = await moongoose .connect (process.env.CONNECTION_URL);
        console.log(`MongoDB connected : ${connect.connection.host}`);
    } catch (err) {
console.log(err);
process.exit(1);   
 }
};

module.exports = connectDb;