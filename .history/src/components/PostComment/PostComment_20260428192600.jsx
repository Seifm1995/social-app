import React from 'react'
import style from "./PostComment.module.css"

const PostComment = ({comment}) => {
  // console.log(comment)
  if (!comment) return null;
  let{commentCreator,createdAt,content} = comment;

  return (
    <div className='w-full rounded-md borde'>
    </div>
  )
  
}


export default PostComment;
