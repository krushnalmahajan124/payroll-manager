import express from 'express';
import {
  getSalaries,
  generateSalary,
  markSalaryPaid,
} from '../controllers/salaryController.js';

const router = express.Router();

router.route('/').get(getSalaries).post(generateSalary);
router.patch('/:id/pay', markSalaryPaid);

export default router;
