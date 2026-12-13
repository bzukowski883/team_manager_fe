import axios from "axios";

export async function submitUserSignupAPI(data) {
    return await axios.post("/api/auth/signup", data)
}
export async function submitUserLogInAPI(data) {
    return await axios.post("/api/auth/login", data)
}