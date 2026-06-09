import React from 'react'
import style from "./PostComment.module.css"

const PostComment = ({comment}) => {
  // console.log(comment)
  if (!comment) return null;
  let{commentCreator,createdAt,content} = comment;

  return (
    <div className='wfull '>
    </div>
  )
  
}


export default PostComment;
