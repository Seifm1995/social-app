import React from "react";
import style from "./PostComment.module.css";

const PostComment = ({ comment }) => {
  // console.log(comment)
  if (!comment) return null;
  let { commentCreator, createdAt, content } = comment;

  return (
    <div className="w-full my-2 rounded-md border-2 border-slate-900 bg-slate-500 text-white p-3">
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <img src={commentCreator.photo} className="size-10" alt="" />
          <p>{commentCreator.name}</p>
        </div>
        <span className="text-slate-300 text-sm">{createdAt}</span>
      </div>
      <div className="content px-16">
        {content}
      </div>
    </div>
  );
};

export default PostComment;
