import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { toast } from 'react-toastify'
import axios from 'axios'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'

const AddTeacher = () => {

    const [techImg, setTechImg] = useState(false)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [experience, setExperience] = useState('1 Year')
    const [tutionFees, setTutionFees] = useState('')
    const [about, setAbout] = useState('')
    const [speciality, setSpeciality] = useState('Maths')
    const [address1, setAddress1] = useState('')
    const [address2, setAddress2] = useState('')

    const { backendUrl } = useContext(AppContext)
    const { aToken } = useContext(AdminContext)

    const onSubmitHandler = async (event) => {
        event.preventDefault()

        try {

            if (!techImg) {
                return toast.error('Image Not Selected')
            }

            const formData = new FormData();

            formData.append('image', techImg)
            formData.append('name', name)
            formData.append('email', email)
            formData.append('password', password)
            formData.append('experience', experience)
            formData.append('tutionFees', Number(tutionFees))
            formData.append('about', about)
            formData.append('speciality', speciality)
            formData.append('address', JSON.stringify({ line1: address1, line2: address2 }))

            // console log formdata            
            formData.forEach((value, key) => {
                console.log(`${key}: ${value}`);
            });

            const { data } = await axios.post(backendUrl + '/api/admin/add-teacher', formData, { headers: { aToken } })
            if (data.success) {
                toast.success(data.message)
                setTechImg(false)
                setName('')
                setPassword('')
                setEmail('')
                setAddress1('')
                setAddress2('')
                setAbout('')
                setTutionFees('')
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
            console.log(error)
        }

    }

    return (
        // <form onSubmit={onSubmitHandler} className='m-5 w-full'>

        //     <p className='mb-3 text-lg font-medium'>Add Teacher</p>

        //     <div className='bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll'>
        //         <div className='flex items-center gap-4 mb-8 text-gray-500'>
        //             <label htmlFor="tech-img">
        //                 <img className='w-16 bg-gray-100 rounded-full cursor-pointer' src={techImg ? URL.createObjectURL(techImg) : assets.upload_area} alt="" />
        //             </label>
        //             <input onChange={(e) => setTechImg(e.target.files[0])} type="file" name="" id="tech-img" hidden />
        //             <p>Upload Teacher <br /> picture</p>
        //         </div>

        //         <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>

        //             <div className='w-full lg:flex-1 flex flex-col gap-4'>

        //                 <div className='flex-1 flex flex-col gap-1'>
        //                     <p>Your name</p>
        //                     <input onChange={e => setName(e.target.value)} value={name} className='border rounded px-3 py-2' type="text" placeholder='Name' required />
        //                 </div>

        //                 <div className='flex-1 flex flex-col gap-1'>
        //                     <p>Teacher Email</p>
        //                     <input onChange={e => setEmail(e.target.value)} value={email} className='border rounded px-3 py-2' type="email" placeholder='Email' required />
        //                 </div>


        //                 <div className='flex-1 flex flex-col gap-1'>
        //                     <p>Set Password</p>
        //                     <input onChange={e => setPassword(e.target.value)} value={password} className='border rounded px-3 py-2' type="password" placeholder='Password' required />
        //                 </div>

        //                 <div className='flex-1 flex flex-col gap-1'>
        //                     <p>Experience</p>
        //                     <select onChange={e => setExperience(e.target.value)} value={experience} className='border rounded px-2 py-2' >
        //                         <option value="1 Year">1 Year</option>
        //                         <option value="2 Year">2 Years</option>
        //                         <option value="3 Year">3 Years</option>
        //                         <option value="4 Year">4 Years</option>
        //                         <option value="5 Year">5 Years</option>
        //                         <option value="6 Year">6 Years</option>
        //                         <option value="8 Year">8 Years</option>
        //                         <option value="9 Year">9 Years</option>
        //                         <option value="10 Year">10 Years</option>
        //                     </select>
        //                 </div>

        //                 <div className='flex-1 flex flex-col gap-1'>
        //                     <p>Fees</p>
        //                     <input onChange={e => setTutionFees(e.target.value)} value={tutionFees} className='border rounded px-3 py-2' type="number" placeholder='Teacher fees' required />
        //                 </div>

        //             </div>

        //             <div className='w-full lg:flex-1 flex flex-col gap-4'>

        //                 <div className='flex-1 flex flex-col gap-1'>
        //                     <p>Speciality</p>
        //                     <select onChange={e => setSpeciality(e.target.value)} value={speciality} className='border rounded px-2 py-2'>
        //                         <option value="Maths">Maths</option>
        //                         <option value="Physics">Physics</option>
        //                         <option value="Chemistry">Chemistry</option>
        //                         <option value="Biology">Biology</option>
        //                         <option value="English">English</option>
        //                         <option value="Computer">Computer</option>
        //                     </select>
        //                 </div>


                        

        //                 <div className='flex-1 flex flex-col gap-1'>
        //                     <p>Address</p>
        //                     <input onChange={e => setAddress1(e.target.value)} value={address1} className='border rounded px-3 py-2' type="text" placeholder='Address 1' required />
        //                     <input onChange={e => setAddress2(e.target.value)} value={address2} className='border rounded px-3 py-2' type="text" placeholder='Address 2' required />
        //                 </div>

        //             </div>

        //         </div>

        //         <div>
        //             <p className='mt-4 mb-2'>About Teacher</p>
        //             <textarea onChange={e => setAbout(e.target.value)} value={about} className='w-full px-4 pt-2 border rounded' rows={5} placeholder='write about doctor'></textarea>
        //         </div>

               

        //     </div>
        //      <button type='submit' className='bg-primary px-10 py-3 mt-4 text-white rounded-full'>Add Teacher</button>


        // </form>
<form
  onSubmit={onSubmitHandler}
  className="m-5 w-full max-w-4xl mx-auto h-[90vh] flex flex-col border rounded bg-white"
>
  <div className="p-6 flex-1 overflow-y-auto">
    <p className="mb-3 text-lg font-medium">Add Teacher</p>

    {/* Scrollable form fields */}
    <div className="flex items-center gap-4 mb-6 text-gray-500">
      <label htmlFor="tech-img">
        <img
          className="w-16 h-16 bg-gray-100 rounded-full cursor-pointer"
          src={techImg ? URL.createObjectURL(techImg) : assets.upload_area}
          alt=""
        />
      </label>
      <input
        onChange={(e) => setTechImg(e.target.files[0])}
        type="file"
        id="tech-img"
        hidden
      />
      <p>Upload Teacher <br /> picture</p>
    </div>

    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left Column */}
      <div className="flex-1 flex flex-col gap-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="border rounded px-3 py-2"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="border rounded px-3 py-2"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="border rounded px-3 py-2"
          required
        />
        <select
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="border rounded px-2 py-2"
        >
          <option value="1 Year">1 Year</option>
          <option value="2 Year">2 Years</option>
          <option value="3 Year">3 Years</option>
          <option value="4 Year">4 Years</option>
          <option value="5 Year">5 Years</option>
          <option value="6 Year">6 Years</option>
          <option value="8 Year">8 Years</option>
          <option value="9 Year">9 Years</option>
          <option value="10 Year">10 Years</option>
        </select>
        <input
          type="number"
          value={tutionFees}
          onChange={(e) => setTutionFees(e.target.value)}
          placeholder="Teacher Fees"
          className="border rounded px-3 py-2"
          required
        />
      </div>

      {/* Right Column */}
      <div className="flex-1 flex flex-col gap-4">
        <select
          value={speciality}
          onChange={(e) => setSpeciality(e.target.value)}
          className="border rounded px-2 py-2"
        >
          <option value="Maths">Maths</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Biology">Biology</option>
          <option value="English">English</option>
          <option value="Computer">Computer</option>
        </select>
        <input
          type="text"
          value={address1}
          onChange={(e) => setAddress1(e.target.value)}
          placeholder="Address 1"
          className="border rounded px-3 py-2"
          required
        />
        <input
          type="text"
          value={address2}
          onChange={(e) => setAddress2(e.target.value)}
          placeholder="Address 2"
          className="border rounded px-3 py-2"
          required
        />
        <textarea
          value={about}
          onChange={(e) => setAbout(e.target.value)}
          placeholder="About Teacher"
          className="border rounded px-4 py-2"
          rows={4}
        ></textarea>
      </div>
    </div>
  </div>

  {/* Sticky submit button */}
  <div className="p-6 bg-white border-t">
    <button
      type="submit"
      className="bg-blue-500 w-full py-3 text-white rounded-full"
    >
      Add Teacher
    </button>
  </div>
</form>


    )
}

export default AddTeacher