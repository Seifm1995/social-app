import React from "react";
import style from "./PostDetails.module.css";
import { useParams } from "react-router-dom";


const PostDetails = () => {
  let { id } = useParams();

  return (
    <div className={style.postDetails}>
      <h1></h1>
    </div>
  );
}


export default PostDetails;