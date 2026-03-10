import express, { Router } from "express";
import {
    getAllProjects,
    getProject,
    // createProject,
    // updateProject,
    // deleteProject
} from "../controllers/projectController";

const router: Router = express.Router();

router.get("/projects", getAllProjects);
router.get("/projects/:id", getProject);
// router.post("/projects", createProject);
// router.put("/projects/:id", updateProject);
// router.delete("/projects/:id", deleteProject);

export default router;