const UserService = require('../services/userService')
const userService = new UserService()

// Vista: Mostrar lista de usuarios
exports.showList = async (req, res) => {
    try {
        const users = await userService.getAll()
        res.render('users/list', {
            title: 'Lista de Usuarios - Modo Empresa',
            users: users
        })
    } catch (error) {
        res.status(500).render('error', { message: error.message })
    }
}

// Vista: Mostrar formulario de creación
exports.showCreate = (req, res) => {
    res.render('users/create', {
        title: 'Crear Nuevo Usuario - Modo Empresa'
    })
}

// Vista: Mostrar detalles de un usuario
exports.showUser = async (req, res) => {
    try {
        const id = req.params.id
        const user = await userService.filterById(id)
        if (!user) {
            return res.status(404).render('error', { message: 'Usuario no encontrado' })
        }
        res.render('users/show', {
            title: 'Detalles del Usuario - Modo Empresa',
            user: user
        })
    } catch (error) {
        res.status(500).render('error', { message: error.message })
    }
}

// Vista: Mostrar formulario de edición
exports.showEdit = async (req, res) => {
    try {
        const id = req.params.id
        const user = await userService.filterById(id)
        if (!user) {
            return res.status(404).render('error', { message: 'Usuario no encontrado' })
        }
        res.render('users/edit', {
            title: 'Editar Usuario - Modo Empresa',
            user: user
        })
    } catch (error) {
        res.status(500).render('error', { message: error.message })
    }
}

// API: Obtener todos los usuarios (JSON)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAll()
        res.json(users)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// API: Obtener usuario por ID (JSON)
exports.getUsers = async (req, res) => {
    try {
        const id = req.params.id
        const user = await userService.filterById(id)
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' })
        }
        res.json(user)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// API: Crear usuario (desde API)
exports.createUserAPI = async (req, res) => {
    try {
        let data = req.body
        const user = await userService.create(data)
        res.status(201).json({ message: 'Usuario guardado exitosamente', user })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// Acción: Crear usuario (desde formulario HTML)
exports.createUser = async (req, res) => {
    try {
        let data = req.body
        const user = await userService.create(data)
        res.redirect('/users')
    } catch (error) {
        res.status(500).render('error', { message: error.message })
    }
}

// API: Actualizar usuario (desde API)
exports.updateUserAPI = async (req, res) => {
    let data = req.body
    const id = req.params.id
    try {
        const user = await userService.filterById(id)
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' })
        }
        const updatedUser = await userService.update(id, data)
        res.json({ message: 'Usuario actualizado exitosamente', user: updatedUser })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// Acción: Actualizar usuario (desde formulario HTML)
exports.updateUser = async (req, res) => {
    let data = req.body
    const id = req.params.id
    try {
        const user = await userService.filterById(id)
        if (!user) {
            return res.status(404).render('error', { message: 'Usuario no encontrado' })
        }
        await userService.update(id, data)
        res.redirect('/users')
    } catch (error) {
        res.status(500).render('error', { message: error.message })
    }
}

// API: Eliminar usuario (desde API)
exports.deleteUserAPI = async (req, res) => {
    const id = req.params.id
    try {
        const user = await userService.filterById(id)
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' })
        }
        await userService.delete(id)
        res.json({ message: 'Usuario eliminado exitosamente' })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// Acción: Eliminar usuario (desde formulario HTML)
exports.deleteUser = async (req, res) => {
    const id = req.params.id
    try {
        const user = await userService.filterById(id)
        if (!user) {
            return res.status(404).render('error', { message: 'Usuario no encontrado' })
        }
        await userService.delete(id)
        res.redirect('/users')
    } catch (error) {
        res.status(500).render('error', { message: error.message })
    }
}