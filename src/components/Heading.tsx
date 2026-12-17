import type { CSSProperties } from "react"
import { memo } from "react"

export type HeadingProps ={
    title: string
    style?: CSSProperties
}

const Heading = ({title:Alias, style}:HeadingProps) => {
    console.log("heading rendered", Alias)

    //const {title:TitleAlias, style} = props // JS Object Desctructuring
    //const title = "auto"
    if(!Alias) return null // early return OR guard clause
    return <h2 style={style}>{  Alias }</h2>
}

export default memo(Heading)