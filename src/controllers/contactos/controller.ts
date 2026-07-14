import { type Request, type Response } from "express";
import prisma from "../../database/prisma.js";

export const obtenerContactos = async (req: Request, res: Response)=>{
    try {
        const contactos = await prisma.contacto.findMany();
        res.json(contactos);
    } catch (error) {
        res.status(500).json({error: "Error al obtener contactos"});
    }
}

export const crearContacto = async (req: Request, res: Response)=>{
    const {nombre, celular, ciudad} = req.body;
    try {
        const nuevoContacto = await prisma.contacto.create({
            data: {
                nombre, celular, ciudad
            }
        })

        res.status(201).json(nuevoContacto)
    } catch (error) {
        res.status(500).json({error: "Error al crear contacto"});
    }
}

export const actualizarContacto = async (req: Request, res: Response)=>{
    const {id} = req.params;
    const {nombre, celular, ciudad} = req.body;
    try {
        const contactoActu = await prisma.contacto.update({
            where: {id:Number(id)},
            data : {nombre, celular, ciudad}
        })

        res.json(contactoActu);

    } catch (error) {
        res.status(404).json({error: "Contacto no encontrado"});
    }
}

export const eliminarContacto = async (req: Request, res: Response)=>{
    const {id} = req.params;
    try {
        await prisma.contacto.delete({
            where: {id:Number(id)}
        })

        res.json({exito: "Contacto eliminado"});

    } catch (error) {
        res.status(404).json({error: "Contacto no encontrado"});
    }
}