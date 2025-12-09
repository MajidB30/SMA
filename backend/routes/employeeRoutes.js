import { Router } from 'express';
import {createEmployee , getEmployees , deleteEmployee} from '../controllers/employeeController.js';

const router = Router();


router.post('/createEmployee', createEmployee)
router.get('/getEmployees', getEmployees)
router.delete('/deleteEmployee/:id', deleteEmployee)

export default router;