import express, { Router } from "express";
import {
    getAllProjects,
    getProject,
    createProject,
    // updateProject,
    // deleteProject
} from "../controllers/projectController";
import authenticate from "../middleware/authenticate";

const router: Router = express.Router();

router.get("/projects", authenticate, getAllProjects);
router.get("/projects/:id", authenticate, getProject);
router.post("/projects", createProject);
// router.put("/projects/:id", updateProject);
// router.delete("/projects/:id", deleteProject);

export default router;