import { Router } from 'express';
import { getAllProjects, getProject, getProjectUrgency, createProject, updateProject, deleteProject } from "../controllers/projectController"

const router: Router = Router();

// Define routes
router.get('/projects', getAllProjects);
router.get('/projects/:id', getProject);
router.get('/projects/:id/urgency', getProjectUrgency);
router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

export default router;