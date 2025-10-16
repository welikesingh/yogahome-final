import express from 'express';
import { create, getAllUsers, getUserById, updateUser, deleteUser } from '../controllers/userController.js';

const router = express.Router();

router.post('/user', create);
router.get('/users', getAllUsers);
router.get('/user/:id', getUserById);
router.put('/update/user/:id', updateUser);
router.delete('/delete/user/:id', deleteUser);
export default router;

