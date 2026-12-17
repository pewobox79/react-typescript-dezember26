import { useState } from "react"
import type { SinglePostType } from "../Posts"
import '../../../styles/Post.css'

const SinglePost=({title, body}:SinglePostType)=>{
console.log(body, title)
    const [readState, setReadState] = useState({readMore: false, read: false})

    console.log("readState", readState)

    function handleReadMore(){
        setReadState({...readState, readMore:!readState.readMore})
    }

    function handleRead(){
        setReadState({...readState, read:!readState.read})
    }


    const myClass = readState.read ? "read": ""
    return <div className="postItem">
        <div className={myClass} onClick={handleRead}>
            <h3>{title}</h3>
        {readState.readMore && <p>sadfdsf{body}</p>}
        </div>
        <button onClick={handleReadMore}>{readState.readMore ? "schließen": "Mehr Lesen"}</button>
    </div>


}

export default SinglePost