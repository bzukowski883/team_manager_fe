import { Link, NavLink } from "react-router-dom";

import "./../styles/tokens.css"
import "./../styles/login.css"
import LogoMedium from "./Logo";

/** The page that contains the log in form. 
 * - Browser window does not reload on submit.
 * - Functions as its own page without the header and sidebar.
 * */
export default function Login() {
  function handelSubmit(e) {
    e.preventDefault(); // Prevents the browser from reloading the page
    //TODO: add functionality
    console.log(`Submit sign up form`)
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