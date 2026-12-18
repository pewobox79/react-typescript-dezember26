import { useContext, type SubmitEvent } from "react"
import TextInput from "./_components/TextInput"
import { UserContext } from "../../context/context"


export const DEFAULT_USER_VALUES = {
    username: "",
    password: "",
    isLoggedIn: false
}

const Form = () => {

    const { user, setUser } = useContext(UserContext)

    function handleChange(event: { target: { name: string, value: string } }) {

        const { name, value } = event.target

        setUser({ ...user, [name]: value })

    }

    function handleSubmit(event: SubmitEvent) {
        event.preventDefault()
        const isValid = user.username.length > 1 && user.password.length > 1
        setUser({ ...user, isLoggedIn: isValid })
    }

    return <form onSubmit={handleSubmit}>
        <TextInput
            name="username"
            value={user.username}
            action={handleChange}
        />
        <TextInput
            name="password"
            value={user.password}
            action={handleChange}
        />

        <button type="submit">Submit</button>

    </form>
}

export default Form