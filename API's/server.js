const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

/* MongoDB Connection */

mongoose.connect('mongodb://127.0.0.1:27017/userdb')
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

/* Schema */

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});

const User = mongoose.model('User', userSchema);

/* ----------- CRUD APIs ----------- */

app.get('/', (req, res) => {
    res.send("API is working");
})

/* CREATE */

app.post('/addUser', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.json({ message: "User Added" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* READ */

app.get('/getUsers', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* UPDATE */

app.put('/updateUser/:id', async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, req.body);
        res.json({ message: "User Updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* DELETE */

app.delete('/deleteUser/:id', async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* Server */

app.listen(5000, () => {
    console.log("Server Running on port 5000");
});