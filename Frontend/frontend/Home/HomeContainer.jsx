import Features from "./Features"
import Landing from "./Landing"
import Footer from "../Components/Footer"
import Navbar from "../Components/Navbar."
function HomeContainer(){
    return (
        <div className="w-full h-full">
            <div className='absolute w-full h-[85vh] overflow-hidden '>
                <video 
                src="lp.mp4"
                muted
                autoPlay
                loop
                className="w-full h-[100vh] scale-150"></video>
            </div>
            <div className="relative px-[100px]">
            <Navbar/>
            <Landing/>
            <Features/>
            <Footer/>
            </div>
        </div>
    )
}

export default HomeContainer