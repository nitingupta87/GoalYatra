import { Link } from 'react-router-dom'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
function Landing(){
    useGSAP(()=>{
        gsap.to(".features",{
            x:"-100vw",
            duration:20,
            repeat:-1,
            ease:"none"
        })
    }) 

    return (
        <div className="w-full ">
            <div className='relative z-10 text-white flex flex-col items-center '>
            <h1 className="text-9xl font-bold leading-27 text-center">Personal guide <br />to help track <br /> your goals</h1>

            <h1 className="pt-10 text-xl font-medium">Helps you set clear goals, break them into manageable <br /> tasks,
                track your progress, and stay motivated every day.</h1>
            

            <div className="flex flex-row gap-3 pt-5 relative  text-white justify-center">
                <Link to="/login" 
                    className="border border-1 cursor-pointer hover:bg-blue-600 font-medium rounded-sm p-2">
                    Get Started
                </Link>
                <Link to="/goals"
                className="border border-1 cursor-pointer hover:bg-blue-600 font-medium rounded-sm p-2">View Demo</Link>
            </div>
            </div>
            <div className="w-full overflow-hidden mt-15">
                <div 
                className="flex flex-row justify-between gap-25"> 
                <h1 className='features  whitespace-nowrap shrink-0'>SMART Goals</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Task Breakdown</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Real-Time Tracking</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Progress Visualization</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Milestone Rewards</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Actionable steps</h1>


                <h1 className='features  whitespace-nowrap shrink-0'>SMART Goals</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Task Breakdown</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Real-Time Tracking</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Progress Visualization</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Milestone Rewards</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Actionable steps</h1>


                <h1 className='features  whitespace-nowrap shrink-0'>SMART Goals</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Task Breakdown</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Real-Time Tracking</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Progress Visualization</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Milestone Rewards</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Actionable steps</h1>

            
                <h1 className='features  whitespace-nowrap shrink-0'>SMART Goals</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Task Breakdown</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Real-Time Tracking</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Progress Visualization</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Milestone Rewards</h1>
                <h1 className='features  whitespace-nowrap shrink-0'>Actionable steps</h1>
                </div>
            </div>
        </div>
    )
}

export default Landing