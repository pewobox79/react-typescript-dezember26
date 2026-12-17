import { useState, type SubmitEvent } from "react"
import TextInput from "./_components/TextInput"


const DEFAULT_USER_VALUES = {
    username: "",
    password: ""
}

const Form = () => {

    const [user, setUser] = useState(DEFAULT_USER_VALUES)

    function handleChange(event:{target: {name: string, value: string}}){

        const {name, value} = event.target
    
        setUser({...user, [name]: value })
        
    }

    function handleSubmit(event:SubmitEvent){
        event.preventDefault()
        alert(`data submitted ${JSON.stringify(user)}`)
    }

    console.log("user", user)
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