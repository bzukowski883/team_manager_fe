import { submitUserSignupAPI, submitUserLogInAPI } from "../api/AuthAPI";

export async function submitUserSignup(data){
    let response = await submitUserSignupAPI(data)
    console.log(`response from signup:`, response.data);
    return response.data
}

export async function submitUserLogIn(data){
    let response = await submitUserLogInAPI(data)
    console.log(`response from login:`, response.data);
    return response.data
}