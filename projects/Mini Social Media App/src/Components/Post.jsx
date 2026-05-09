import React, { useContext } from "react";
import { postContext, UserContext } from "../App";

const Post = ({ post, content }) => {
  const currentUser = useContext(UserContext);
  const {dispatch} = useContext(postContext)
  const handleDelete = ()=>{
    if(!window.confirm("Are you sure you want to delete this post?")){ 
      return
    }
    dispatch({type: "DELETE_POST", postId: post.id})
  }

  const onlineUser = currentUser == post.user;

  console.log(onlineUser);
  
  // console.log(post)
  return (
    <div>
      <p>{post?.content}</p>
      {post?.image && (
        <img
          style={{ width: "200px" }}
          src={URL.createObjectURL(post?.image)}
          alt=""
        />
      )}
      <p style={{color: onlineUser? 'green': {}}}>{post?.user}</p>
     {onlineUser && <button  onClick={handleDelete} >Delete</button>}
    </div>
  );
};

export default Post;
