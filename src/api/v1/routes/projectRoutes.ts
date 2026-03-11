import express, { Router } from "express";
import {
    getAllProjects,
    getProject,
    createProject,
    updateProject,
    deleteProject
} from "../controllers/projectController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

router.get("/projects", authenticate, getAllProjects);
router.get("/projects/:id", authenticate, getProject);
router.post("/projects", isAuthorized({ hasRole: ["admin", "lead"] }), createProject);
router.put("/projects/:id", isAuthorized({ hasRole: ["admin", "lead"] }), updateProject);
router.delete("/projects/:id", isAuthorized({ hasRole: ["admin"] }), deleteProject);

export default router;