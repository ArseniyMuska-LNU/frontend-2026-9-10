import { useState, useEffect } from "react"
import { getTrainList } from "../api/trains"
import TrainCard from "./TrainCard"

function TrainList() {
    const [trains, setTrains] = useState([])
    const [errorText, setErrorText] = useState("")

    useEffect(() => {
        async function fetchTrains() {
            const result = await getTrainList()

            if (result.error) {
                setErrorText(result.error)
            } else {
                setTrains(result.data)
            }
        }

        fetchTrains()
    }, [])

    let list = (
            trains.map((item, index) => {
                return <TrainCard item={item} />
            })
        )

    return (
        <>
            <div>{list}</div>
        </>
    )
}

export default TrainList