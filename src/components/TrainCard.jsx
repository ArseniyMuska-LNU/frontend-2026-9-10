function TrainCard({item}) {
    return (
        <div className="train-card">
            <h2 className="train-number">{item.number}</h2>
            <h3 className="train-route">{item.departure_city} → {item.arrival_city}</h3>
            <div className="train-datetime">
                <p>{new Date(item.departure_time).toLocaleString("uk-UA", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                })}</p>
                <p>{new Date(item.departure_time).toLocaleString("uk-UA", {
                    hour: "2-digit",
                    minute: "2-digit"
                })}</p>
            </div>
            <p className="train-duration">{item.duration}</p>
        </div>
    )
}

export default TrainCard