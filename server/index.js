

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const config = require('config')
const authRouter = require('./routes/auth.routes');
const fileRouter = require('./routes/file.routes');
const PORT = config.get('serverPort')
const corsMiddleware = require('./middleware/cors.middleware');
const fileUpload = require("express-fileupload");

app.use(fileUpload({}));
app.use(corsMiddleware);
app.use(express.json());
app.use( '/api/auth', authRouter)
app.use('/api/file',fileRouter)


const start = async () => {
    try{
        await mongoose.connect(config.get("dbUrl"))

        app.listen(PORT, () => {
            console.log('Server started on port ' + PORT);
        })
    }catch(e){

    }
}

start();

mongoose.connection.on('connected', () => {
    console.log('Mongoose событие: подключено к MongoDB');
});
mongoose.connection.on('error', (err) => {
    console.error('Mongoose событие: ошибка подключения:', err);
});
mongoose.connection.on('disconnected', () => {
    console.log('Mongoose событие: отключено от MongoDB');
});