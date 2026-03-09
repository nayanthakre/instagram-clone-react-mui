import AppBar from "@mui/material/AppBar";
import { styled } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import React from "react";
import PetsIcon from "@mui/icons-material/Pets";
import InputBase from "@mui/material/InputBase";
import Badge from "@mui/material/Badge";
import Mail from "@mui/icons-material/Mail";
import NotificationsIcon from '@mui/icons-material/Notifications';
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

const StyleToolBar = styled(Toolbar)({
  display: "flex",
  justifyContent: "space-between",
});

const Search = styled("div")(({ theme }) => ({
  backgroundColor: "white",
  padding: "0 10px",
  borderRadius: theme.shape.borderRadius,
  width: "40%",
}));
const Icons = styled("div")(({ theme }) => ({display: "none", gap: "20px", alignItems: "center",[theme.breakpoints.up("sm")]:{display:"flex"}}));
const UserBox = styled("div")(({ theme }) => ({display: "flex", gap: "20px", alignItems: "center",[theme.breakpoints.up("sm")]:{display:"flex"}}));

function Navbar() {
    let [open, setOpen] = React.useState(false);
  return (
    <AppBar position="sticky">
      <StyleToolBar>
        <Typography variant="h6" sx={{ display: { xs: "none", sm: "block" } }}>
          Nayan Dev
        </Typography>
        <PetsIcon sx={{ display: { xs: "block", sm: "none" } }} />
        <Search>
          <InputBase placeholder="search here" />
        </Search>
        <Icons>
          <Badge badgeContent={4} color="error">
            <Mail />
          </Badge>
            <Badge badgeContent={4} color="error">
            <NotificationsIcon/>
          </Badge>
        </Icons>
        <UserBox onClick={e=>setOpen(true)}>
            <Avatar src="/static/images/avatar/1.jpg " onClick={e=>setOpen(true)}/>
            <Typography variant="span">Nayan</Typography>
        </UserBox>

        
      </StyleToolBar>
      <Menu
        
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
      
        open={open}
        onClose={e=>setOpen(false)}
        
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem >Profile</MenuItem>
        <MenuItem >My account</MenuItem>
        <MenuItem >Logout</MenuItem>
      </Menu>
    </AppBar>
  );
}

export default Navbar;
