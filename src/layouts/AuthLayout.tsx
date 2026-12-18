import { useContext } from "react"
import { UserContext } from "../context/context"
import { Navigate, Outlet } from "react-router"

const AuthLayout =()=>{
    const {user} = useContext(UserContext)
    
    if(!user.isLoggedIn){
        return <Navigate to="/login"/>
    }

    return <Outlet/>
}

export default AuthLayout