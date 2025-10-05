const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 8080 // 5 sec timeout
        });

        console.log(`Database Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error("Database Connection Error:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;

