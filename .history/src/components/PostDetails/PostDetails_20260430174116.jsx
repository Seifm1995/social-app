import React from "react";
import style from "./PostDetails.module.css";
import { useParams } from "react-router-dom";


const PostDetails = () => {
  let { id } = useParams();

  return (
    <div className={style.postDetails}>
      <h2>Post Details</h2>
      <p>Post ID: {id}</p>
    </div>
  );
}


export default PostDetails;