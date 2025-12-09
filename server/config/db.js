const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        const conn = await mongoose.connect('mongodb://localhost:27017/myGarage')

        console.log(`MongoDB connected: ${conn.connection.host}`)
        console.log(`Database: ${conn.connection.name}`)

    } catch (error) {
        console.error(`Error ${error.message}`)
        process.exit(1)
    }
}

module.exports = connectDB
