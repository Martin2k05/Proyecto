const express = require("express");
const router = express.Router();
const Crudcontroller = require("../controllers/crud.controller");

const Crud = new Crudcontroller();

const tabla = 'equipos';
const idCampo = 'id_equipos';

//Rutas para operaciones CRUD

router.get("/", async(req, res) => {
    try {
    const equipos = await Crud.obtenerTodos(tabla);
    res.json(equipos);
    } catch (error) {
        console.error("error al obtener equipos:", error);
        res.status(500).json({ message: "error al obtener equipos", error});
    }
});

router.get("/:id", async(req, res) => {
    try {
    const dato = await Crud.obtenerUno(tabla);
    res.json(dato);
    } catch (error) {
        res.status(500).json({ message: "error al obtener los equipos", error});
    }
});

router.post("/", async(req, res) => {
    try {
    const Nuevodato = await Crud.crear(tabla, req.body);
    res.status(201).json(Nuevodato)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put("/:id", async(req, res) => {
    try {
    const datoactualizado = await Crud.crear(tabla, req.params.id, req.body);
    res.json(datoactualizado)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete("/:id", async(req, res) => {
    try {
    const id = req.params.id;
    const resultado = await Crud.Eliminar(tabla, idCampo, id);
    res.json(resultado);
    } catch (error) {
        if (error.message.includes("registro no encontrado")) {
            res.status(404).json({ error: "dato no encontrado" });
        } else {
        res.status(500).json({ error: error.message });
        }
    }
});

module.exports = router