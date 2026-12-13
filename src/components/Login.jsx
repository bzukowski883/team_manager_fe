import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";

import "./../styles/tokens.css"
import "./../styles/login.css"
import LogoMedium from "./Logo";
import { AuthContext } from "../contexts/AuthContext";
import { submitUserLogIn } from "../services/AuthServices";

/** The page that contains the log in form. 
 * - Browser window does not reload on submit.
 * - Functions as its own page without the header and sidebar.
 * */
export default function Login() {
  const { setUserData } = useContext(AuthContext)
  const navigate = useNavigate();
  let [result, setResult] = useState(false)

  let usernameTaken = false
  async function handelSubmit(e) {
    console.log(`Submit log in form`)
    result = false
    e.preventDefault();


    console.log("1!")
    const form = e.target;

    console.log("2!")
    const username = form["username-input"].value;
    const password = form["password-input"].value;

    console.log("almost!")
    try{
      const response = await submitUserLogIn({username, password})
      console.log(response)
      setUserData(response.displayname, response.refreshtoken, response.accesstoken)
      navigate("/calendar")
    }catch(err){
      console.log(err)
      setResult(err.response.data.message)
    }
    
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <form onSubmit={handelSubmit}>
          <div className="box-container">
            <LogoMedium/>

            <input type="text" id="username-input" required placeholder="Enter email or username"></input>
            <input id="password-input" type="password" required placeholder="Enter password"></input>

            <button type="submit" className="submit-button">Log in</button>

            <div className="sign-up">Dont have an account? <Link to="/sign-up" className="link">Sign up here!</Link> </div>
          </div>
        </form>
      </div>
    </div>
  )
}
