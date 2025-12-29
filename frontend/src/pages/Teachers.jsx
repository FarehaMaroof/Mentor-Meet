import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Teachers = () => {

  const {speciality}=useParams()
  const [filterDoc,setFilterDoc]=useState([])
  const [showFilter,setShowFilter]=useState(false)
  const navigate=useNavigate();

  const {teachers}=useContext(AppContext)
  const applyFilter=()=>{
    if(speciality){
      setFilterDoc(teachers.filter(tech=>tech.speciality === speciality))

    }else{
      setFilterDoc(teachers)
    }
  }

  useEffect(()=>{
     applyFilter();
  },[teachers,speciality])


  return (
    <div>
      <p className='text-gray-600 '>
        Browse through the teachers
      </p>
      <div className='flex flex-col sm:flex-row item-start gap-5 mt-5'>
       <button  onClick={()=>setShowFilter(prev=>!prev)} className={`py-1 px-3 border rounded text-sm  transition-all sm:hidden ${showFilter ? 'bg-blue-500 text-white' : ''}`}>Filter</button>
        <div className={` flex flex-col gap-4 text-sm text-gray-600`}>
          <p onClick={()=>speciality === 'Maths'?navigate('/teachers'):navigate('/teachers/Maths')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Maths"?"bg-indigo-100 text-black":""}`}>Maths</p>
          <p onClick={()=>speciality === 'Physics'?navigate('/teachers'):navigate('/teachers/Physics')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Physics"?"bg-indigo-100 text-black":""}`}>Physics</p>
          <p onClick={()=>speciality === 'Chemistry'?navigate('/teachers'):navigate('/teachers/Chemistry')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Chemistry"?"bg-indigo-100 text-black":""}`}>Chemistry</p>
          <p onClick={()=>speciality === 'Biology'?navigate('/teachers'):navigate('/teachers/Biology')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Biology"?"bg-indigo-100 text-black":""}`}>Biology</p>
          <p onClick={()=>speciality === 'English'?navigate('/teachers'):navigate('/teachers/English')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "English"?"bg-indigo-100 text-black":""}`}>English</p>
          <p onClick={()=>speciality === 'Computer'?navigate('/teachers'):navigate('/teachers/Computer')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Computer"?"bg-indigo-100 text-black":""}`}>Computer</p>
          <p onClick={()=>speciality === 'Economics'?navigate('/teachers'):navigate('/teachers/Economics')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Economics"?"bg-indigo-100 text-black":""}`}>Economics</p>
       
      </div>
      <div className='w-full grid grid-cols-auto gap-4 gap-y-6 '>
        {filterDoc.map((item, index) => (
            <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} className='border border-[#C9D8FF] rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={index}>
              <img className='bg-[#EAEFFF]' src={item.image} alt="" />
              <div className='p-4'>
                <div className={`flex items-center gap-2 text-sm text-center ${item.available ? 'text-green-500' : "text-gray-500"}`}>
                  <p className={`w-2 h-2 rounded-full ${item.available ? 'bg-green-500' : "bg-gray-500"}`}></p><p>{item.available ? 'Available' : "Not Available"}</p>
                </div>
                <p className='text-[#262626] text-lg font-medium'>{item.name}</p>
                <p className='text-[#5C5C5C] text-sm'>{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Teachers
