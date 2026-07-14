import { Router } from "express";

import {
  obtenerAlbumes,
  obtenerAlbumPorId,
  crearAlbum,
  actualizarAlbum,
  actualizarAlbumParcial,
  eliminarAlbum
} from "../controllers/album.controller.js";

const router = Router();

router.get("/", obtenerAlbumes);
router.get("/:id", obtenerAlbumPorId);
router.post("/", crearAlbum);
router.put("/:id", actualizarAlbum);
router.patch("/:id", actualizarAlbumParcial);
router.delete("/:id", eliminarAlbum);

export default router;