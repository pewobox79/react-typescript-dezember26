import { useState } from "react"
import {type ReactNode } from "react"
import { NumberContext } from "../context"

const NumberContextProvider =({children}:{children: ReactNode})=>{

  const [num, setNum] = useState(10)
    return <NumberContext value={{ num, setNum }}>{children}</NumberContext>
}
export default NumberContextProvider