import { Link, NavLink } from "react-router-dom";

import "./../styles/tokens.css"
import "../styles/components.css"
import "./../styles/login.css"
import LogoMedium from "./Logo";

/** The page that contains the sign in form. 
 * - Browser window does not reload on submit.
 * - Functions as its own page without the header and sidebar.
 * */
export default function Signup() {
  function handelSubmit(e) {
    e.preventDefault(); // Prevent the browser from reloading the page
    //TODO: add functionality
    console.log(`Submit sign up form`)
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
          </form>
        </div>
      </div>
    </div>
  )
}