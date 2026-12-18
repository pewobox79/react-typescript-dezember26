import { Outlet } from "react-router"
import Header from "../components/Header"
import UserContextProvider from "../context/Provider/UserContextProvider"
import NumberContextProvider from "../context/Provider/NumberContextProvider"

const MainLayout = () => {

    return <UserContextProvider>
        <Header />
        <NumberContextProvider>
            <Outlet />
        </NumberContextProvider>
        <footer>
            <h1> footer</h1>
        </footer>
    </UserContextProvider>
}

export default MainLayout