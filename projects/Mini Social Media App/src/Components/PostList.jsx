import React, { useContext } from "react";
import Post from "./Post";
import { postContext } from "../App";

const PostList = () => {

  const {state }  = useContext(postContext)

  
  return (
    <div>
      {state?.posts?.map((post, index) => (
       <Post key={index} post={post}  />
      ))}
    </div>
  );
};

export default PostList;
