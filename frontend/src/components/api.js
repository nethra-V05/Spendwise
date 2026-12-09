import axios from "axios";

const API = axios.create({
    baseURL: "https://spendwise-z74c.vercel.app"
});

export default API;