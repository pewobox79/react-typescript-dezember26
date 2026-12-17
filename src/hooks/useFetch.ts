import { useEffect, useState } from "react";

export function useFetch(url:string, initValue:any) {

    const [data, setData] = useState(initValue)
    const [error, setError] = useState(false)
    const [success, setSuccess] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(url)
                if (!response.ok) {
                    console.log("response failed")
                    setError(true)
                }

                const data = await response.json()
                setTimeout(() => {
                    setData(data)
                    setSuccess(true)
                    setIsLoading(false)
                }, 3000)

            } catch (err) {
                console.log("error")
                setError(true)
            } finally {
                //setIsLoading(false)
            }
        }

        fetchData()

    }, [])

    return [data, error, isLoading, success]

}