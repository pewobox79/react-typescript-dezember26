import { useEffect, useState } from "react"
import { BASE_API } from "../../utils/constant"
import SinglePost from "./_components/SinglePost"


export type SinglePostType = {
    id: number
    body: string
    title: string
}

export type PostTypes = SinglePostType[]

const Posts = () => {

    const [posts, setPosts] = useState<PostTypes>([])
    const [state, setState] = useState({ error: false, isLoading: true, success: false })
    useEffect(() => {

        const getPosts = async () => {
            try {
                const response = await fetch(`${BASE_API}/posts`)
                if (!response.ok) {
                    console.log("response failed")
                    setState({ ...state, error: true, isLoading: false })
                }

                const data = await response.json()
                setTimeout(()=>{
setPosts(data)
setState({...state, isLoading: false, success: true})
                }, 3000)
                
            } catch (err) {
                console.log("error")
                setState({...state, error: true, isLoading: false})
            }
        }

        getPosts()

    }, [])

    const PostList = posts.map((post) => <SinglePost key={post.id} {...post} />)
    return <div>

        <h1>ArtikelÜbersicht</h1>
        {state.isLoading && <p>Daten werden geladen...</p>}
        {state.error && <p>Es ist ein Fehler aufgetreten</p>}
        {state.success && <p>Daten erfolgreich geladen</p>}
        {PostList}
    </div>
}

export default Posts