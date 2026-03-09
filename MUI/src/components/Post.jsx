import React from 'react'
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { red } from "@mui/material/colors";
import ShareIcon from "@mui/icons-material/Share";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Checkbox from "@mui/material/Checkbox";
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Favorite from '@mui/icons-material/Favorite';


function Post({ title, date, image, description, avatarLetter }) {
  const fallbackTitle = "Shrimp and Chorizo Paella";
  const fallbackDate = "September 14, 2016";
  const fallbackImage = "https://mui.com/static/images/cards/paella.jpg";
  const fallbackDescription =
    "This impressive paella is a perfect party dish and a fun meal to cook together with your guests.";

  const displayTitle = title || fallbackTitle;
  const displayDate = date || fallbackDate;
  const displayImage = image || fallbackImage;
  const displayDescription = description || fallbackDescription;

  const avatarText = (avatarLetter || displayTitle?.[0] || "U").toUpperCase();

  return (
    <Card sx={{ marginBottom: 4 }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: red[500] }} aria-label="user">
            {avatarText}
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title={displayTitle}
        subheader={displayDate}
      />
      <CardMedia
        component="img"
        image={displayImage}
        alt={displayTitle}
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {displayDescription}
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <IconButton aria-label="add to favorites">
          <Checkbox
            icon={<FavoriteBorder />}
            checkedIcon={<Favorite sx={{ color: "red" }} />}
          />
        </IconButton>
        <IconButton aria-label="share">
          <ShareIcon />
        </IconButton>
      </CardActions>
    </Card>
  )
}

export default Post