const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authenticateToken = require('../middleware/auth');

router.post('/register', userController.register);
router.post('/login', userController.login);
router.get('/users', authenticateToken, userController.getUsers);
router.put('/update/:id', authenticateToken, userController.updateUser);
router.delete('/delete/:id', authenticateToken, userController.deleteUser);

module.exports = router;
