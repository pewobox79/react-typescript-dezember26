import { Link } from "react-router"

const Header = () => {

    return <header>
        <nav>
            <div>
                <Link to="/">Homepage</Link>
            </div>
            <div>
                <Link to="/aboutme">AboutMe</Link>
            </div>
        </nav>
    </header>
}

export default Header