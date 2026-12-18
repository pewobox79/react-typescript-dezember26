import { useLoaderData, useParams, useSearchParams } from "react-router"

const ErrorPage =()=>{

    const clientParams = useParams()
console.log("params client", clientParams)
const params = useLoaderData()
console.log("params loader", params)
const [search, setSearch] = useSearchParams()
console.log("search", search.get("h"))

    return <h1>page not found {JSON.stringify(params)}</h1>
}

export default ErrorPage