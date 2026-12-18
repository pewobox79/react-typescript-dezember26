import { useState } from "react"
import type { ReactNode } from 'react'
import { UserContext } from "../context"
import { DEFAULT_USER_VALUES } from "../../components/Form/Form"

const UserContextProvider = ({ children }: { children: ReactNode }) => {

    const [user, setUser] = useState(DEFAULT_USER_VALUES)

    return <UserContext value={{ user, setUser }}>
        {children}
    </UserContext>
}

export default UserContextProvider