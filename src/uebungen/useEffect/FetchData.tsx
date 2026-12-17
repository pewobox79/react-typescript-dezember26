import { useEffect, useState } from "react"
import { BASE_API } from "../../utils/constant"




const FetchData =()=>{

    const [userData, setUserData] = useState<{id:number, username:string}[]>([])

    useEffect(()=>{

        async function getData(){
            try{
                const url = `${BASE_API}/users`
                const response = await fetch(url)
                if(!response.ok){
                    throw Error("response failed")
                }
                const data = await response.json()
                setUserData(data)
            }catch(err){
                console.log("error", err)
            }
        }
        getData()
    },[])

    const UserList = userData.map((user)=>{
        return <div key={user.id}>{user.username}</div>
    })

    console.log("user Data", userData)
    return <div>
        <h1>Datenausgabe:</h1>
        {UserList}
    </div>
}

export default FetchData