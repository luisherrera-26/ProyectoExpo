import axios from "axios";

const API = axios.create({
  baseURL: "http://172.16.101.27:3000",
});

export default API;
