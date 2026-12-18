import { useContext } from "react"
import Basic from "../uebungen/useEffect/Basics"
import { UserContext } from "../context/context"
import Counter from "../uebungen/ClassBasedToFunc/CounterCB"

const Homepage =()=>{
    const {user} = useContext(UserContext)
    return <>
    <h1>Homepage {user?.username}</h1>
    <Basic/>
    
    <Counter/></>
}

export default Homepage