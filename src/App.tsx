import './styles/App.css'
import Heading from './components/Heading'
import List from './components/List/List'
import { shoppingItems } from './static/shoppingList'
import Form from './components/Form/Form'
import Basic from './uebungen/useEffect/Basics'
import FetchData from './uebungen/useEffect/FetchData'
import Posts from './components/Posts/Posts'

export default function App() {
  
  return <>
    <h1>React mit TS</h1>
    <ul className='ulWrapper'>
      <li>item in app</li>
    </ul>
    <p>Hallo paragraph</p>
    {/* <Heading title="Mein Titel" style={{color: "green", backgroundColor: "red"}}/>
    <Heading title='Meine Liste:'/>
    <List data={shoppingItems}/>
    <Form/> */}
    <FetchData/>
    <Posts/>
  


    </>

  
}


