import axios from "axios";


const api = axios.create({
    baseURL: "https://uatapi.dfccil.com/dfccil",
    headers: {
        "Content-Type" : "application/json"
    },
});


export default api;