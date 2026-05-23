import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const createBooking = (data) => API.post("/bookings", data);
export const getOffers = () => API.get("/offers");

export default API;