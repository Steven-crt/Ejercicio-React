const express=require('express')
const router=express.Router()
const userController=require('../controllers/userController')

// Rutas API (retornan JSON) - PRIMERO para evitar conflictos
router.get('/api', userController.getAllUsers)
router.post('/api', userController.createUserAPI)
router.get('/api/:id', userController.getUsers)
router.put('/api/:id', userController.updateUserAPI)
router.delete('/api/:id', userController.deleteUserAPI)

// Rutas específicas para vistas HTML
router.get('/create', userController.showCreate)
router.get('/:id/edit', userController.showEdit)

// Rutas generales para vistas HTML (ÚLTIMAS)
router.get('/', userController.showList)
router.post('/', userController.createUser)
router.put('/:id', userController.updateUser)
router.delete('/:id', userController.deleteUser)
router.get('/:id', userController.showUser)

module.exports=router