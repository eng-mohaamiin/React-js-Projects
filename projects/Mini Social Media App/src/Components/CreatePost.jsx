import React, { useRef, useState } from "react";
import { useContext } from "react";
import { postContext } from "../App";

const CreatePost = ({ user }) => {
  const { dispatch } = useContext(postContext)
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const imageRef = useRef();
  const contentRef = useRef()




  // handleSubmit
  const handleSubmit = (e) => {
    e.preventDefault();
    let newPosts = { content, image, user, id: Date.now() };
    // setPosts((prev) => [newPosts, ...prev]);
    dispatch({type: "ADD_NEW_POST", post: newPosts})
    setContent("");
    setImage(null);
    contentRef.current.focus()
  };

  return (
    <div>
      <h1>Create Post</h1>
      <form onSubmit={handleSubmit}>
        <input
        ref={contentRef}
          onChange={(e) => setContent(e.target.value)}
          type="text"
          placeholder="Post Content"
          value={content}
        />
        <input
          ref={imageRef}
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />
        <button type="submit">Submit</button> <br />
      </form>
    </div>
  );
};

export default CreatePost;
