import { useState, useEffect } from "react"
import { getTrainList } from "../api/trains"
import TrainCard from "./TrainCard"

function TrainList() {
    const [trains, setTrains] = useState([])
    const [errorText, setErrorText] = useState("")
    const [isError, setIsError] = useState(false)

    const [trainFrom, setTrainFrom] = useState("")
    const [trainTo, setTrainTo] = useState("")
    const [trainDate, setTrainDate] = useState("")

    const [filteredList, setFilteredList] = useState([])
    const [isFiltered, setIsFiltered] = useState(false)

    useEffect(() => {
        async function fetchTrains() {
            const result = await getTrainList()

            if (result.error) {
                setErrorText(result.error)
                setIsError(true)
            } else {
                setTrains(result.data)
            }
        }

        fetchTrains()
    }, [])

    let list = (
        trains.map((item) => {
            return <TrainCard key={item.id} item={item} />
        })
    )

    let listFiltered = (
        filteredList.map((item) => {
            return <TrainCard key={item.id} item={item} />
        })
    )

    function filterTrains() {
        let filtered = trains
        
        if (trainFrom) {
            filtered = filtered.filter((item) => {
                return trainFrom === item.departure_city
            })
        }

        if (trainTo) {
            filtered = filtered.filter((item) => {
                return trainTo === item.arrival_city
            })
        }

        if (trainDate) {
            filtered = filtered.filter((item) => {
                return item.departure_time.slice(0, 10) === trainDate
            })
        }

        setFilteredList(filtered)
    }

    return (
        <>
            <form className="trains-filter" onSubmit={(e) => {
                e.preventDefault()
                filterTrains()
                setIsFiltered(true)
            }}>
                <div className="filter-inputs">
                    <input type="text" value={trainFrom} onChange={(e) => {setTrainFrom(e.target.value)}} name="train-from" id="train-from" placeholder="Звідки" />
                    <input type="text" value={trainTo} onChange={(e) => {setTrainTo(e.target.value)}} name="train-to" id="train-to" placeholder="Куди" />
                    <input type="date" value={trainDate} onChange={(e) => {setTrainDate(e.target.value)}} name="train-date" id="train-date" />
                </div>
                <div className="filter-buttons">
                    <button onClick={() => {
                        setIsFiltered(false)
                        setTrainFrom("")
                        setTrainTo("")
                        setTrainDate("")
                        setFilteredList([])
                        }} type="button">Очистити</button>
                    <button type="submit">Знайти</button>
                </div>
            </form>
            <div className="trains-list">{isError ? errorText : ( isFiltered ? listFiltered : list)}</div>
        </>
    )
}

export default TrainList