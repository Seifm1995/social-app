import React from 'react'
import style from "./PostComment.module.css"

const PostComment = ({comment}) => {
  // console.log(comment)
  if (!comment) return null;
  return (
    <div>
      <p>{comment.content}</p>
    </div>
  )
  
}


export default PostComment;
