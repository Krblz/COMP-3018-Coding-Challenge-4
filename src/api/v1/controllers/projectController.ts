import { Request, Response } from "express";
import { 
    getAllProjectsService, 
    getProjectService, 
    createProjectService, 
    updateProjectService, 
    deleteProjectService 
} from "../services/projectService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const getAllProjects = (req: Request, res: Response) => {
    const projects = getAllProjectsService();
    res.status(200).json({ message: "Get all Projects", data: projects });
};

export const getProject = (req: Request, res: Response) => {
    const project: number = Number(req.params.id);
    const result = getProjectService(project);
    res.status(201).send({ message: "Get specific Projects", data: result });
};

export const createProject = (req: Request, res: Response) => {
    let { name, status } = req.body;

    if (!name) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Missing required: name" });
    }
    if (!status) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Missing required: status" });
    }

    let result = createProjectService(name, status)
    res.status(HTTP_STATUS.CREATED).json({ message: result });
};

export const updateProject = (req: Request, res: Response) => {
    let id = Number(req.params.id);
    let { name, status } = req.body;

    let result = updateProjectService(id, name, status);

    if (result === undefined) {
        res.status(HTTP_STATUS.NOT_FOUND).json({ error: `Project not found` });
    }

    res.status(HTTP_STATUS.OK).json({ message: result });
};

export const deleteProject = (req: Request, res: Response) => {
    let id = Number(req.params.id);

    if (!isValidId(id)) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Id must be numerical" });
    }

    let result = deleteProjectService(id);
    if (result) {
        res.status(HTTP_STATUS.OK).json({ message: "Project deleted" });
    }
    else {
        res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Project not found" });
    }
};

function isValidId(id: number): boolean {
    if (Number.isNaN(id)) {
        return false;
    }
    return true;
}
