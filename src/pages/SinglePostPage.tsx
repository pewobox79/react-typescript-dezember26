import { useLoaderData, useParams } from "react-router"

const SinglePostPage =()=>{

    const data = useLoaderData()
    console.log("post in singlepostpage", data)
    return <h1>{data.title}</h1>
}

export default SinglePostPage