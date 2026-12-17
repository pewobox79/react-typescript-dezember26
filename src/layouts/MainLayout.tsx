import { Outlet } from "react-router"
import Header from "../components/Header"

const MainLayout =()=>{

    return <>
    <Header/>
    
    <Outlet/>
    
    <footer>
        <h1> footer</h1>
    </footer>
    
    </>
}

export default MainLayout