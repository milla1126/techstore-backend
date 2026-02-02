const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || 'mongodb+srv://mitobar_db_user:1hRrz3gLjnkC1y32@cluster0.okdeygu.mongodb.net/';
        
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log('MongoDB Conectado');
        return true;
        
    } catch (error) {
        console.log('MongoDB no disponible - usando modo desarrollo');
        return false;
    }
};

module.exports = connectDB;