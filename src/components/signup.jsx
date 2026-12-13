import { Link, NavLink } from "react-router-dom";
import { submitUserSignup } from "../services/AuthServices";
import "./../styles/tokens.css"
import "../styles/components.css"
import "./../styles/login.css"
import LogoMedium from "./Logo";
import { useState } from "react";
import { AuthContext } from "../contexts/AuthContext";

/** The page that contains the sign in form. 
 * - Browser window does not reload on submit.
 * - Functions as its own page without the header and sidebar.
 * */
export default function Signup() {
  
  let [result, setResult] = useState(false)
  let [dontMatch, setDontMatch] = useState(false)

  let usernameTaken = false
  async function handelSubmit(e) {
    console.log(`Submit sign up form`)
    result = false
    e.preventDefault();


    console.log("1!")
    const form = e.target;

    console.log("2!")
    const username = form["username-input"].value;
    const password = form["password-input"].value;
    const passwordConfirmation = form["password-confirmation-input"].value;
      
    console.log("3!")
    if (password !== passwordConfirmation){
      console.log("nope!")
      setDontMatch(true)
      return;
    }
    setDontMatch(false)

    console.log("almost!")
    try{
      const response = await submitUserSignup({username, password})
      setResult("User successfully created")
    }catch(err){
      console.log(err.response)
      setResult(err.response.data.message)
    }
    
  };

  return (
    <div className="login-page">
      <div className="signup-box">
        <div className="box-container">
          <LogoMedium/>
          <form onSubmit={handelSubmit} className="sign-up-form">

            {/* This would be what shows up when a message is sent etc. */}
            <div className="divider-text">Enter email or display name.</div>
            <input type="text" id="username-input" required placeholder="Enter email or display name"></input>

            <div className="divider-text">Enter a secure password.</div>
            <input id="password-input" type="password" required placeholder="Enter password"></input>
            <input id="password-confirmation-input" type="password" required placeholder="Confirm password"></input>

            <button type="submit" className="submit-button" >Sign up</button>

            <div className="sign-up">Already have an account? <Link to="/sign-in" className="link">Back to sign in</Link></div>
            { dontMatch && <div>Passwords Do Not Match</div>}
            { result && <div>{result}</div>}
          </form>
        </div>
      </div>
    </div>
  )
}