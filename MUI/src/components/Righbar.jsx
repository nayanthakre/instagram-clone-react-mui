import React from 'react'
import Box from '@mui/material/Box'
import AvatarGroup from '@mui/material/AvatarGroup';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';


function Righbar() {
  return (
    <Box  flex={2} p={2} sx={{display:{xs:"none", sm:"block"}}}>
        <Box position="fixed">
        <Typography variant="h6" fontWeight={100}>Online Friends</Typography>
        <AvatarGroup max={4}>
<Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
      <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
      <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
          </AvatarGroup>
        <Typography variant="h6" fontWeight={100} mt={2}>Latest Photo</Typography>
        <ImageList cols={3} rowHeight={100} gap={5}>
      <ImageListItem>
        <img
          src={`https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFuZHNjYXBlJTIwc2VhJTIwYnklMjB1c2VyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60`}
          alt="Image 1"
          loading="lazy"
        />
      </ImageListItem>
      <ImageListItem>
        <img
          src={`https://images.unsplash.com/photo-1551782450-a2132b4ba21d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFuZHNjYXBlJTIwc2VhJTIwYnklMjB1c2VyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60`}
          alt="Image 2"
          loading="lazy"    />
        </ImageListItem>
         <ImageListItem>
        <img
          src={`https://images.unsplash.com/photo-1522770179533-24471fcdba45?auto=format&fit=crop&w=500&q=60`}
          alt="Image 3"
          loading="lazy"
        />
      </ImageListItem>
        </ImageList>

        <Typography variant="h6" fontWeight={100} mt={3}>
          Testimonials
        </Typography>
        <Card sx={{ mt: 1 }}>
          <CardHeader
            avatar={<ChatBubbleOutlineIcon />}
            title="What people are saying"
            subheader="Real users from your community"
          />
          <CardContent>
            <List dense>
              <ListItem>
                <ListItemAvatar>
                  <Avatar alt="Alex" src="/static/images/avatar/2.jpg" />
                </ListItemAvatar>
                <ListItemText
                  primary="Alex"
                  secondary="Love the clean design and dark mode!"
                />
              </ListItem>
              <ListItem>
                <ListItemAvatar>
                  <Avatar alt="Sara" src="/static/images/avatar/3.jpg" />
                </ListItemAvatar>
                <ListItemText
                  primary="Sara"
                  secondary="Feels just like Instagram but faster."
                />
              </ListItem>
            </List>
            <TextField
              size="small"
              fullWidth
              placeholder="Share your thoughts..."
              sx={{ mt: 1 }}
            />
            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 1 }}
              onClick={() => console.log('Send testimonial')}
            >
              Send
            </Button>
          </CardContent>
        </Card>
        </Box>
    </Box>
  )
}

export default Righbar