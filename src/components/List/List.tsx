
import type { ShoppingListType } from '../../static/shoppingList'
import styles from '../../styles/List.module.css'
import Heading from '../Heading'
import ListItem from './_components/ListItem'

type ListProps = {
    data: ShoppingListType 
}
const List = ({ data }: ListProps) => {


    const ulClass = `${styles.ulWrapper} redText` //template string
    //const ulClass2 = styles.ulWrapper + ' ' + 'redText' // equivalent zu oben

    //...spread-operator erstellt eine Shallow-Copy und reproduziert das objekt in einem neuen Kontext
    const RenderList = data.map((item) => <ListItem key={item.id} {...item}>
        <Heading title='Heading list item' />
    </ListItem>)

    return <ul className={ulClass}>
        {RenderList}
    </ul>
}

export default List