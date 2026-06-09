import React from 'react'
import style from "./PostComment.module.css"

const PostComment = ({comment}) => {
  console.log(comment)
  if (!comment) return null;
  // let{commentCreator,createdAt,content} = comment;

  return (
    <div>
      <h1>comment{comment.createdAt}</h1>
    </div>
  )
  
}


export default PostComment;
