import React from "react";
import style from "./PostDetails.module.css";
import { useParams } from "react-router-dom";


const PostDetails = () => {
  let { id } = useParams();

  return (
    <div>
      <h1>post <details></details></h1>
    </div>
  );
}


export default PostDetails;