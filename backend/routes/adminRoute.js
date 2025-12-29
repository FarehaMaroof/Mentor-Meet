import express from 'express';
import { loginAdmin, appointmentsAdmin, appointmentCancel, addTeacher, allTeachers, adminDashboard } from '../controllers/adminController.js';
import { changeAvailablity } from '../controllers/teacherController.js';
import authAdmin from '../middleware/authAdmin.js';
import upload from '../middleware/multer.js';
const adminRouter = express.Router();

adminRouter.post("/login", loginAdmin)
adminRouter.post("/add-teacher", authAdmin, upload.single('image'), addTeacher)
adminRouter.get("/appointments", authAdmin, appointmentsAdmin)
adminRouter.post("/cancel-appointment", authAdmin, appointmentCancel)
adminRouter.get("/all-Teachers", authAdmin, allTeachers)
adminRouter.post("/change-availability", authAdmin, changeAvailablity)
adminRouter.get("/dashboard", authAdmin, adminDashboard)

export default adminRouter;