import { Link, NavLink } from "react-router-dom";

import "./../styles/tokens.css"
import "../styles/components.css"
import "./../styles/login.css"
import LogoMedium from "./Logo";

export default function Signup() {
  function handelSubmit(e) {
    e.preventDefault(); // Prevent the browser from reloading the page

    console.log(`Submit sign up form`)
  };

  return (
    <div className="login-page">
      <div className="signup-box">
        <div className="box-container">
          <form onSubmit={handelSubmit} className="sign-up-form">
            <LogoMedium/>

            <div className="divider-text">Enter an email or username.</div>
            <input type="text" id="username-input" required placeholder="Enter email or username"></input>

            <div className="divider-text">Enter a secure password.</div>
            <input id="password-input" type="password" required placeholder="Enter password"></input>
            <input id="password-confirmation-input" type="password" required placeholder="Confirm password"></input>

            <button type="submit" className="submit-button" >Sign in</button>

            <div className="sign-up">Already have an account? <Link to="/sign-in" className="link">Back to sign in</Link></div>
          </form>
        </div>
      </div>
    </div>
  )
}