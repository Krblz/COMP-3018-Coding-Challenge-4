import { Router } from 'express';
import {setUserClaims} from "../controllers/adminController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const adminRoutes: Router = Router();

// no roles defined to set up inital admin user
// update this route to be protected by admin role after setting up the initial admin user
adminRoutes.post('/admin/setClaims',authenticate, isAuthorized({ hasRole: ["admin", "lead"] }), setUserClaims);

export default adminRoutes;