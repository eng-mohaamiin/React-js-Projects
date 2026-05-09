import React, { useEffect, useReducer, useState } from "react";
import Login from "./Components/Login";
import Header from "./Components/Header";
import PostList from "./Components/PostList";
import CreatePost from "./Components/CreatePost";
import { createContext, useContext } from "react";
import PostReducer from "./PostReducer";

export const UserContext = createContext();
// waxaa laga maarmaya posts iyo setposts
export const postContext = createContext({
  posts: [],
});

const App = () => {
  const [user, setUser] = useState("amiin");
  const [posts, setPosts] = useState([]);

  // waa stateka laga shaqeeynaayo oo ah postcontext
  const initialPostState = useContext(postContext);
  const [state, dispatch] = useReducer(PostReducer, initialPostState);
  console.log("this is state", state)

  useEffect(() => {
    document.title = user ? `Welcome ${user}` : "Please Login";
  }, [user]);

  if (!user) {
    return <Login setUser={setUser} />;
  }

  return (
    <postContext.Provider value={{state, dispatch}}>
      <UserContext.Provider value={user}>
        <Header setUser={setUser} />
        <CreatePost user={user}  />
        <PostList  />
      </UserContext.Provider>
    </postContext.Provider>
  );
};

export default App;
