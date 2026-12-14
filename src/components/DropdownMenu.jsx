import "../styles/tokens.css"
import "../styles/components.css"

import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';


export default function BasicMenu({children}) {
  const id = React.useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };



  return (
    <div className="dropdown-menu" >
      <Button
        id={buttonId}
        aria-controls={open ? menuId : undefined}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={handleClick}
      >
        <svg focusable="false" viewBox="0 0 24 20" width="24" height="24" fill="var(--svg-color)"> <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"></path></svg>
      </Button>
      <Menu
        className="open-dropdown-menu" 
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': buttonId,
          },
        }}
      >
        {children}
      </Menu>
    </div>
  );
}
