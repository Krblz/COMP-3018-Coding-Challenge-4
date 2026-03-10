import { Request, Response } from "express";
import * as projectService from "../services/projectService"

export const getAllProjects = (req: Request, res: Response) => {
    const projects = projectService.getAllProjects();
    res.status(200).json({ message: "Get all Projects", data: projects });
};

export const getProject = (req: Request, res: Response) => {
    const project: number = Number(req.params.id);
    projectService.getProject(project);
    res.status(201).send({ message: "Get specific Projects", data: projectService.getProject(project) });
};

export const calculatePopularity = (req: Request, res: Response) => {
    const project: number = Number(req.params.id);
    projectService.calculatePopularity(project);
    res.status(201).send({ message: "Calculate Project Popularity", data: projectService.calculatePopularity(project) });
};