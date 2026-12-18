import { useContext, useRef, type SubmitEvent } from "react"
import TextInput from "./_components/TextInput"
import { UserContext } from "../../context/context"


export const DEFAULT_USER_VALUES = {
    username: "",
    password: ""
}

const Form = () => {

    const {user, setUser} = useContext(UserContext)

    const vornameRef = useRef<React.Ref<HTMLInputElement> | null>(null)

    function handleChange(event:{target: {name: string, value: string}}){

        const {name, value} = event.target
    
        setUser({...user, [name]: value })
        
    }

    function handleSubmit(event:SubmitEvent){
        event.preventDefault()
        console.log("ref", vornameRef)
        //alert(`data submitted ${JSON.stringify(user)}`)
    }
console.log("vornRef", vornameRef.current)
    console.log("user", user)
    return <form onSubmit={handleSubmit}>
        <input name="vorname" ref={vornameRef} />
        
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