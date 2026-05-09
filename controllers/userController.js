const UserService = require('../services/userService')
const userService = new UserService()

exports.getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAll()
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({ "error": error.message })
    }
}

exports.getUsers = async (req, res) => {
    try {
        const id = req.params.id
        const user = await userService.filterById(id)
        if (!user) {
            return res.status(404).json({ "message": "Usuario no encontrado" })
        }
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ "error": error.message })
    }
}

exports.createUser = async (req, res) => {
    try {
        let data = req.body
        await userService.create(data)
        res.status(201).json({ "message": "Usuario creado exitosamente" })
        
    } catch (error) {
        res.status(500).json({ "error": error.message })
    }
}

exports.updateUser = async (req, res) => {
    let data = req.body
    const id = req.params.id
    const user = await userService.filterById(id)
    if (!user) {
        return res.status(404).json({ "message": "Usuario no encontrado" })
    }
    await userService.update(id, data)
    res.send('Se modifico el registro correctamente')
}

exports.deleteUser = async (req, res) => {
    const id = req.params.id
    const user = await userService.filterById(id)
    if (!user) {
        return res.status(404).json({ "message": "Usuario no encontrado" })
    }
    await userService.delete(id)
    res.send(201).json({ "message": "Usuario eliminado exitosamente" })
}