import { useState, type ReactNode } from "react"
import type { ShoppingItemTypes } from "../../../static/shoppingList"
import styles from '../../../styles/List.module.css'
import Heading from "../../Heading"
type ListItemProps = ShoppingItemTypes & {children?: ReactNode}

const ListItem =({name, amount, children}: ListItemProps)=>{

    console.log("list item rendered", name)

    const [buy, setBuy] = useState<boolean>(false)
  
    function handleClick(){
        setBuy(!buy)
        console.log("btn clicked", buy)
    }

      console.log("buy outside fnc", buy)

    return <li className={styles.listItem}>
        <h2 className={`${buy ? styles.bought : ""}`}>Artikel: {name} - Menge: {amount}</h2>
        <button onClick={handleClick}>{buy ? "Kaufen": "Gekauft"}</button>
        {children}
        <Heading title="heading direkt"/>
    </li>
}

export default ListItem