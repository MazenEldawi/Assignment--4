const express = require("express");
const app = express();
const port = 3000;
const fs = require("node:fs");

app.use(express.json());

// read and write data from a JSON file 
const getUsers = () => {
    const data = fs.readFileSync("users.json")
    return JSON.parse(data)
};
const saveUsers = (users) => {
    fs.writeFileSync("users.json", JSON.stringify(users))
}

// add user

app.post("/user", (req, res) => {
    const users = getUsers()
    const { name, age, email } = req.body;
    const exists = users.find(u => u.email === email);
    if (exists) {
        return res.json({ message: "Email already exists" })
    }
    const newUser = {
        id: users.length + 1,
        name,
        age,
        email
    }
    users.push(newUser)
    saveUsers(users)
    res.json({ message: "User added successfully" })
})

// Update user

app.patch("/user/:id", (req, res) => {
    const users = getUsers()
    const id = parseInt(req.params.id)
    const user = users.find(u => u.id === id)

    if (!user) {
        return res.json({ message: "User not found" })
    }
    const { name, age, email } = req.body

    if (name) { user.name = name }
    if (name) { user.age = age }
    if (name) { user.email = email }

    saveUsers(users)

    res.json({ message: "User Updated successfully" })
})

// delete user

app.delete("/user/:id", (req, res) => {
    const users = getUsers()
    const id = parseInt(req.params.id)

    const index = users.findIndex(u => u.id === id)

    if (index === -1) {
        return res.json({ message: "User Not found" })
    }

    users.splice(index, 1)
    saveUsers(users)

    res.json({ message: "User deleted successfully" })
})

// get user by name     

app.get("/user/getByName", (req, res) => {
    const users = getUsers()
    const { name } = req.query

    const user = users.find(u => u.name === name)
    if (!user) {
        return res.json({ message: "User not found" })
    }
    res.json(user)
})

//get all users

app.get("/user", (req, res) => {
    const users = getUsers()
    res.json(users)
})


// filter by age 

app.get("/user/filter", (req, res) => {
    const users = getUsers()
    const minAge = parseInt(req.query.minAge)

    const result = users.filter(u => u.age >= minAge)

    if (result.length === 0) {
        return res.json({ message: "User not found" })
    }
    res.json(result)
})

//get user by id

app.get("/user/:id", (req, res) => {
    const users = getUsers()
    const id = parseInt(req.params.id)

    const user = users.find(u => u.id === id)

    if (!user) {
        return res.json({ message: "User not found" })
    }
    res.json(user)
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
