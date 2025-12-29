import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import teacherModel from "../models/teacherModel.js";
import appointmentModel from "../models/appointmentModel.js";

// API for doctor Login 
const loginTeacher = async (req, res) => {

    try {

        const { email, password } = req.body
        const user = await teacherModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: "Invalid credentials" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
            res.json({ success: true, token })
        } else {
            res.json({ success: false, message: "Invalid credentials" })
        }


    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get doctor appointments for teacher panel
const appointmentsTeacher = async (req, res) => {
    try {

        const { techId } = req.body
        const appointments = await appointmentModel.find({ techId })

        res.json({ success: true, appointments })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to cancel appointment for doctor panel
const appointmentCancel = async (req, res) => {
    try {

        const { techId, appointmentId } = req.body

        const appointmentData = await appointmentModel.findById(appointmentId)
        if (appointmentData && appointmentData.techId === techId) {
            await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })
            return res.json({ success: true, message: 'Appointment Cancelled' })
        }

        res.json({ success: false, message: 'Appointment Cancelled' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

// API to mark appointment completed for doctor panel
const appointmentComplete = async (req, res) => {
    try {

        const { techId, appointmentId } = req.body

        const appointmentData = await appointmentModel.findById(appointmentId)
        if (appointmentData && appointmentData.techId === techId) {
            await appointmentModel.findByIdAndUpdate(appointmentId, { isCompleted: true })
            return res.json({ success: true, message: 'Appointment Completed' })
        }

        res.json({ success: false, message: 'Appointment Cancelled' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

// API to get all doctors list for Frontend
const teacherList = async (req, res) => {
    try {

        const teachers = await teacherModel.find({}).select(['-password', '-email'])
        res.json({ success: true, teachers })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

// API to change doctor availablity for Admin and Doctor Panel
const changeAvailablity = async (req, res) => {
    try {

        const { techId } = req.body

        const techData = await teacherModel.findById(techId)
        await teacherModel.findByIdAndUpdate(techId, { available: !techData.available })
        res.json({ success: true, message: 'Availablity Changed' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get doctor profile for  Doctor Panel
const teacherProfile = async (req, res) => {
    try {

        const { techId } = req.body
        const profileData = await teacherModel.findById(techId).select('-password')

        res.json({ success: true, profileData })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to update doctor profile data from  Doctor Panel
const updateTeacherProfile = async (req, res) => {
    try {

        const { techId, tutionFees, address, available } = req.body

        await teacherModel.findByIdAndUpdate(techId, { tutionFees, address, available })

        res.json({ success: true, message: 'Profile Updated' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get dashboard data for doctor panel
const teacherDashboard = async (req, res) => {
    try {

        const { techId } = req.body

        const appointments = await appointmentModel.find({ techId })

        let earnings = 0

        appointments.map((item) => {
            if (item.isCompleted || item.payment) {
                earnings += item.amount
            }
        })

        let students = []

        appointments.map((item) => {
            if (!students.includes(item.userId)) {
                students.push(item.userId)
            }
        })



        const dashData = {
            earnings,
            appointments: appointments.length,
            students: students.length,
            latestAppointments: appointments.reverse()
        }

        res.json({ success: true, dashData })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

export {
    loginTeacher,
    appointmentsTeacher,
    appointmentCancel,
    teacherList,
    changeAvailablity,
    appointmentComplete,
    teacherDashboard,
    teacherProfile,
    updateTeacherProfile
}