const PostReducer = (state, action) => {
  switch (action.type) {
    case "ADD_NEW_POST": {
      // new posts
      const newPost = action.post
      return { posts: [newPost, ...state.posts] }
    }

    case "DELETE_POST": {
        const deletingPostId = action.postId
        const newPost = state.posts.filter((post) => post.id !== deletingPostId)
        return {posts: newPost}
    }

    default :return state

  }
};

export default PostReducer