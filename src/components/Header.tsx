import { Link } from "react-router"

const Header = () => {

    return <header>
        <nav>
            <div>
                <Link to="/">Homepage</Link><br/>
            </div>
            <div>
                <Link to="/artikel">AboutMe</Link>
            </div>
        </nav>
    </header>
}

export default Header