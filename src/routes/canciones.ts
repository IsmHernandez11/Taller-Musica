import { Router } from "express";

import {
  obtenerCanciones,
  obtenerCancionPorId,
  crearCancion,
  actualizarCancion,
  actualizarCancionParcial,
  eliminarCancion
} from "../controllers/cancion.controller.js";

const router = Router();

router.get("/", obtenerCanciones);
router.get("/:id", obtenerCancionPorId);
router.post("/", crearCancion);
router.put("/:id", actualizarCancion);
router.patch("/:id", actualizarCancionParcial);
router.delete("/:id", eliminarCancion);

export default router;