import "../../styles/tokens.css"
import "../../styles/user.css"

export function ProfilePicture({classname="profile-picture", style}) {
  return (
    <img className={classname} style={style}
      src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Windows_10_Default_Profile_Picture.svg/960px-Windows_10_Default_Profile_Picture.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20221210150350" 
      alt="Profile Picture"
    />
  )
}