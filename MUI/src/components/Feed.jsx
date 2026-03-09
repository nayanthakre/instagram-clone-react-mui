import Box from "@mui/material/Box";
import React from "react";
import Typography from "@mui/material/Typography";
import Post from "./Post";


const posts = [
  {
    id: 1,
    title: "Nayan Dev",
    date: "2 min ago • New Delhi",
    image:
      "https://images.unsplash.com/photo-1517263904808-5dc91e3e7044?auto=format&fit=crop&w=800&q=80",
    description: "Golden hour walks hit different. 🌅 #sunset",
    avatarLetter: "N",
  },
  {
    id: 2,
    title: "Travel Diaries",
    date: "1 hour ago • Mountains",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    description: "Chasing clouds and quiet places.",
    avatarLetter: "T",
  },
  {
    id: 3,
    title: "Food Stories",
    date: "Yesterday • Home",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    description: "Homemade goodness on a rainy day. ☔🍜",
    avatarLetter: "F",
  },
];

function Feed() {
  return (
    <Box flex={4} p={2}>
      <Typography variant="h6" fontWeight={500} mb={2}>
        Latest posts
      </Typography>
      {posts.map((post) => (
        <Post key={post.id} {...post} />
      ))}
    </Box>
  );
}

export default Feed;
