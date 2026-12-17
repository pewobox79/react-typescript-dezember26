import { BASE_API } from "../../utils/constant"
import SinglePost from "./_components/SinglePost"
import { useFetch } from "../../hooks/useFetch"

export type SinglePostType = {
    id: number
    body: string
    title: string
}

export type PostTypes = SinglePostType[]

const Posts = () => {

    const url = `${BASE_API}/posts`
    const [data, error, isLoading, success] = useFetch(url, [] as PostTypes)
    
    if(!data) return
    const PostList = data?.map((post:SinglePostType) => <SinglePost key={post.id} {...post} />)
    return <div>
        <h1>ArtikelÜbersicht</h1>
        {isLoading && <p>Daten werden geladen...</p>}
        {error && <p>Es ist ein Fehler aufgetreten</p>}
        {success && <p>Daten erfolgreich geladen</p>}
        {PostList}
    </div>
}

export default Posts