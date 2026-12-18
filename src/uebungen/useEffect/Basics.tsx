import { useEffect, useState } from "react"

const Basic = () => {
    

    const [consent, setConsent] = useState(false)
        console.log("consent state", consent)
    useEffect(() => {

        console.log("effect runs")
        if(!consent) return // early return
        const div = document.createElement("div")
        const root = document.getElementById("root")
        div.textContent = "Daten werden getrackt"
        root?.append(div)

        // clean up function => läuft erst beim zweiten mal wenn effect vollständig durchlaufen ist! early return 
        // stoppt useEffect frühzeitig
        return ()=>{
            console.log("clean runs")   
            div.remove()
        }

    }, [consent])


    return <div>
        <h1>UseEffect Übung</h1>
        <button
            onClick={() => setConsent(!consent)}>
            consent {consent ? "cancel" : "accept"}
        </button>
    </div>
}
export default Basic