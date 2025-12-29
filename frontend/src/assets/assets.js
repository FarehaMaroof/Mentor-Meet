import t1 from './t1.avif'
import t2 from './t2.avif'
import t3 from './t3.avif'
import t4 from './t4.avif'
import t5 from './t5.avif'
import t7 from './t7.avif'
import t6 from './t6.avif'
import logo from './logo.png'
import profile_pic from './profile_pic.jpg'
import group_profiles from './group_profiles.jpg'
import Maths from './S1.png'
import Physics from './S2.png'
import Chemistry from './S3.png'
import Biology from './S4.png'
import English from './S5.png'
import Computer from './S6.png'
import Economics from './S7.png'
import appointment from './appointment.jpg'

export const assets={
   appointment,logo,profile_pic,group_profiles
}

export const specialityData=[
    {
    speciality:'Maths',
    image:Maths
    },
    {
    speciality:'Physics',
    image:Physics
    },
    {
    speciality:'Chemistry',
    image:Chemistry
    },
    {
    speciality:'Biology',
    image:Biology
    },
    {
    speciality:'English',
    image:English
    },
    {
    speciality:'Computer',
    image:Computer
    },
    {
    speciality:'Economics',
    image:Economics
    }
]


export const teachers = [
    {
        _id:'te1',
        name:'Malti Mavya',
        image:t1,
        speciality:'Maths',
        experience:'4 years',
        about:'I explain topics relating to real life examples and being working since 4 years an enthusiastic teacher',
        tutionFees:500,
        address:{
            line1:'2B kareli',
            line2:'Circle ring road, prayagraj'
        }
    },
    {
        _id:'te2',
        name:'Rohit Sharma',
        image:t2,
        speciality:'Physics',
        experience:'6 years',
        about:'I focus on concept clarity with practical examples and problem-solving techniques.',
        tutionFees:600,
        address:{
            line1:'45 Civil Lines',
            line2:'Near Hanuman Mandir, Prayagraj'
        }
    },
    {
        _id:'te3',
        name:'Anjali Verma',
        image:t3,
        speciality:'Chemistry',
        experience:'5 years',
        about:'I make chemistry easy by connecting concepts with daily life and experiments.',
        tutionFees:550,
        address:{
            line1:'12 Katra Road',
            line2:'Katra, Prayagraj'
        }
    },
    {
       _id:'te4',
        name:'Suresh Kumar',
        image:t4,
        speciality:'Biology',
        experience:'8 years',
        about:'I believe in strong fundamentals and interactive teaching for better understanding.',
        tutionFees:650,
        address:{
            line1:'78 Tagore Town',
            line2:'Near University Road, Prayagraj'
        }
    },
    {
        _id:'te5',
        name:'Pooja Singh',
        image:t5,
        speciality:'English',
        experience:'4 years',
        about:'I help students improve grammar, communication skills, and confidence.',
        tutionFees:500,
        address:{
            line1:'33 Ashok Nagar',
            line2:'Alopibagh, Prayagraj'
        }
    },
    {
        _id:'te6',
        name:'Amit Mishra',
        image:t6,
        speciality:'Computer',
        experience:'7 years',
        about:'I teach programming basics with real-world projects and hands-on practice.',
        tutionFees:700,
        address:{
            line1:'90 Rajapur',
            line2:'Near Railway Crossing, Prayagraj'
        }
    },
    {
       _id:'te7',
        name:'Neha Gupta',
        image:t7,
        speciality:'Economics',
        experience:'5 years',
        about:'I explain economic concepts using current examples and case studies.',
        tutionFees:550,
        address:{
            line1:'21 George Town',
            line2:'Near Company Garden, Prayagraj'
        }
    }
]