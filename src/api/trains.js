import axios from "axios";

export async function getTrainList() {
    try {
        let response = await axios.get("http://localhost:3000/trains")

        return {
            data: response.data,
            error: null
        }
    } catch(err) {
        return {
            data: null,
            error: err
        }
    }
}