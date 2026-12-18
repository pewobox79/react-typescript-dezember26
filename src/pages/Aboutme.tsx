import { useContext } from "react"
import { Outlet } from "react-router"
import { NumberContext } from "../context/context"

const Aboutme =()=>{

    const numberContext = useContext(NumberContext)
    
    return <>
    <h1>About me {numberContext?.num}</h1>
    <button onClick={()=>{
        numberContext?.setNum(prev => prev +1)
        numberContext?.setNum(prev => prev +1)
        numberContext?.setNum(prev => prev +1)
        numberContext?.setNum(prev => prev +1)
    }}>incr</button>
    <Outlet/>
    </>
}

export default Aboutme