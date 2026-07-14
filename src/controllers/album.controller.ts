import { type Request, type Response } from "express";
import prisma from "../database/prisma.js";

// Obtener todos los álbumes
export const obtenerAlbumes = async (req: Request, res: Response) => {
  try {
    const albumes = await prisma.album.findMany();
    res.json(albumes);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener álbumes" });
  }
};

// Obtener un álbum por ID
export const obtenerAlbumPorId = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const album = await prisma.album.findUnique({
      where: { id: Number(id) },
      include: {
        canciones: true
      }
    });

    if (!album) {
      return res.status(404).json({ error: "Álbum no encontrado" });
    }

    res.json(album);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener álbum" });
  }
};

// Crear álbum
export const crearAlbum = async (req: Request, res: Response) => {
  const { titulo, artista, anio } = req.body;

  try {
    const nuevoAlbum = await prisma.album.create({
      data: {
        titulo,
        artista,
        anio
      }
    });

    res.status(201).json(nuevoAlbum);
  } catch (error) {
    res.status(500).json({ error: "Error al crear álbum" });
  }
};

// Actualizar álbum completo con PUT
export const actualizarAlbum = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { titulo, artista, anio } = req.body;

  try {
    const albumActualizado = await prisma.album.update({
      where: { id: Number(id) },
      data: {
        titulo,
        artista,
        anio
      }
    });

    res.json(albumActualizado);
  } catch (error) {
    res.status(404).json({ error: "Álbum no encontrado" });
  }
};

// Actualizar álbum parcialmente con PATCH
export const actualizarAlbumParcial = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { titulo, artista, anio } = req.body;

  try {
    const albumActualizado = await prisma.album.update({
      where: { id: Number(id) },
      data: {
        ...(titulo !== undefined && { titulo }),
        ...(artista !== undefined && { artista }),
        ...(anio !== undefined && { anio })
      }
    });

    res.json(albumActualizado);
  } catch (error) {
    res.status(404).json({ error: "Álbum no encontrado" });
  }
};

// Eliminar álbum
export const eliminarAlbum = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await prisma.album.delete({
      where: { id: Number(id) }
    });

    res.json({ mensaje: "Álbum eliminado correctamente" });
  } catch (error) {
    res.status(404).json({ error: "Álbum no encontrado" });
  }
};