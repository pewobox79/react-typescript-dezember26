import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";
import { DEFAULT_USER_VALUES } from "../components/Form/Form";

type NumberContextType ={
    num: number,
    setNum: Dispatch<SetStateAction<number>>
}
export const NumberContext = createContext<NumberContextType | null>(null)




type UserType ={
    username: string
    password: string
    isLoggedIn: boolean
}
type UserContextType ={
    user: UserType,
    setUser: Dispatch<SetStateAction<UserType>> 
}

export const UserContext = createContext<UserContextType>({user: DEFAULT_USER_VALUES, setUser:()=>{} })