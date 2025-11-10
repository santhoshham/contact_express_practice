const express = require('express');
const app = express();
require('dotenv').config();
const contactRoutes = require('./routes/contact');
const errorHandler = require('./middleware/errorHandler')
const connectDb = require('./config/dbConnection');
const userRoutes = require('./routes/user')

const port =process.env.PORT || 3000;
connectDb();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('root is running fine');
})
app.use('/api/contacts' , contactRoutes);
app.use('/api/users' ,userRoutes);

app.use(errorHandler)
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});