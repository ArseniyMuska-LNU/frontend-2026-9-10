function TrainCard({item}) {
    return (
        <div style={{display: "flex", gap: "0.75rem"}}>
            <p>{item.number}</p>
            <p>{item.departure_city}</p>
            <p>{item.arrival_city}</p>
            <p>{new Date(item.departure_time).toLocaleString("uk-UA", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            })}</p>
            <p>{item.duration}</p>
        </div>
    )
}

export default TrainCard