import React from 'react'
import style from "./PostComment.module.css"

const PostComment = ({comment}) => {
let{commentCreator,createdAt,content} = comment;

  console.log(comment)
  if (!comment) return null;
  return (
    <div>
      <h1>comment{createdAt}</h1>
      <p>{content}</p>
    </div>
  )
  
}


export default PostComment;
