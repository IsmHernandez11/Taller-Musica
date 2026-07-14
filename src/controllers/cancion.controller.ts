import { type Request, type Response } from "express";
import prisma from "../database/prisma.js";

// Obtener todas las canciones
export const obtenerCanciones = async (req: Request, res: Response) => {
  try {
    const canciones = await prisma.cancion.findMany();
    res.json(canciones);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener canciones" });
  }
};

// Obtener canción por ID
export const obtenerCancionPorId = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const cancion = await prisma.cancion.findUnique({
      where: { id: Number(id) },
      include: {
        album: true
      }
    });

    if (!cancion) {
      return res.status(404).json({ error: "Canción no encontrada" });
    }

    res.json(cancion);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener canción" });
  }
};

// Crear canción
export const crearCancion = async (req: Request, res: Response) => {
  const { titulo, duracion, albumId } = req.body;

  try {
    const nuevaCancion = await prisma.cancion.create({
      data: {
        titulo,
        duracion,
        albumId
      }
    });

    res.status(201).json(nuevaCancion);
  } catch (error) {
    res.status(500).json({
      error: "Error al crear canción. Verifica que el albumId exista."
    });
  }
};

// Actualizar canción completa con PUT
export const actualizarCancion = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { titulo, duracion, albumId } = req.body;

  try {
    const cancionActualizada = await prisma.cancion.update({
      where: { id: Number(id) },
      data: {
        titulo,
        duracion,
        albumId
      }
    });

    res.json(cancionActualizada);
  } catch (error) {
    res.status(404).json({ error: "Canción no encontrada o albumId inválido" });
  }
};

// Actualizar canción parcialmente con PATCH
export const actualizarCancionParcial = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { titulo, duracion, albumId } = req.body;

  try {
    const cancionActualizada = await prisma.cancion.update({
      where: { id: Number(id) },
      data: {
        ...(titulo !== undefined && { titulo }),
        ...(duracion !== undefined && { duracion }),
        ...(albumId !== undefined && { albumId })
      }
    });

    res.json(cancionActualizada);
  } catch (error) {
    res.status(404).json({ error: "Canción no encontrada o albumId inválido" });
  }
};

// Eliminar canción
export const eliminarCancion = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await prisma.cancion.delete({
      where: { id: Number(id) }
    });

    res.json({ mensaje: "Canción eliminada correctamente" });
  } catch (error) {
    res.status(404).json({ error: "Canción no encontrada" });
  }
};