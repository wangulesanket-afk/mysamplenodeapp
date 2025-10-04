const { default: axios } = require('axios')
const express = require('express')
const app = express()
const PORT = process.env.PORT || 9000

app.use(express.json())

app.get(`/api/GetDetails`, (req, res) => {
    try {
    const { name, age } = req.body;
    res.json({ message: "This is for testing purpose only." + name })
    }
    catch(error){
        res.json(error);
    }
})

app.get(`/api/GetDetailsByParams/:name/:age`, (req, res) => {
    const {name, age} = req.params;
    res.json({ message: "params : - " + name + " - " + age })
})

app.get(`/api/GetDetailsByQuery`, (req, res) => {
    const {name, age} = req.query;
    res.json({ message: "query : - " + name + " - " + age })
})

app.get(`/api/GetUsers`, async (req, res) => {
    await axios.get(`https://dummyjson.com/users/1`)
    .then((response) => res.json(response.data))
    .catch((error) => res.json(error))
})

app.listen(PORT, () => console.log(`Server running on port ${PORT}`))