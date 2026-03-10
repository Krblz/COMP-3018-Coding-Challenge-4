import express, { Router } from "express";
import {
    getAllProjects,
    getProject,
    calculatePopularity,
    // createProject,
    // updateProject,
    // deleteProject
} from "../controllers/projectController";

const router: Router = express.Router();

router.get("/projects", getAllProjects);
router.get("/projects/:id", getProject);
router.get("/projects/:id/popularity", calculatePopularity);
// router.post("/projects", createProject);
// router.put("/projects/:id", updateProject);
// router.delete("/projects/:id", deleteProject);

export default router;