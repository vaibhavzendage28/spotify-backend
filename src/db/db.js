const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully ✅');
    } catch (error) {
        console.error('Error connecting to MongoDB ❌: ', error);
        process.exit(1); // explaination -> Exit the process with a failure code (1) to indicate that the application encountered an error during startup. This is a common practice to signal that the application did not start successfully.
    }
}

module.exports = connectDB;