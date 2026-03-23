import { Router } from 'express';

import { getAllUsers, getUserByEmail, getBuscarNombre, postCrearUsuario} from '../services/userServices.js';

const router = Router();

router.get('/', getAllUsers);

router.get('/buscarPorEmail/:email', getUserByEmail);

router.get('/buscarPorNombre/:nombre', async (req, res) => {
    const { nombre } = req.params;
    try {
        const allUserByName = await getBuscarNombre(nombre);
        res.json(allUserByName);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {

    try {
        const { nombre, documento, carnet, email, contrasenia } = req.body;

        const newUser = await postCrearUsuario(nombre, documento, carnet, email, contrasenia);

        res.status(201).json(newUser);

    }catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id_usuario', async (req, res) => {
    const { id_usuario } = req.params;
    const { nombre, documento, carnet, email, contrasenia } = req.body;
    
    const usuario = [nombre, documento, carnet, email, contrasenia, id_usuario];
    
    try {
        await actualizarUsuario(res, usuario);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;