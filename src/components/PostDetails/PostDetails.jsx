import React from "react";
import style from "./PostDetails.module.css";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import PostComment from "../PostComment/PostComment";

const PostDetails = () => {
  let { id } = useParams();

  function getSinglePost() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        token: localStorage.getItem("userToken"),
      },
    });
  }

  let { data, isError, isLoading, error } = useQuery({
    queryKey: ["getSinglePost"],
    queryFn: getSinglePost,
    select: (data) => data?.data?.data?.post,
  });

  function getPostComments() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}/comments`, {
      headers: { token: localStorage.getItem("userToken") },
    });
  }

  let { data: comments } = useQuery({
    queryKey: ["getPostComments", id],
    queryFn: getPostComments,
    select: (data) => data?.data?.data?.comments,
  });

  console.log(comments);

  return (
    <div className="w-full my-8 md:w-[80%] lg:w-[60%] rounded-md bg-slate-200 p-4 mx-auto">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-4">
          <img className="size-10 rounded-full" src={data?.user.photo} alt="" />
          <p>{data?.user.name}</p>
        </div>
        <div className="text-xs text-slate-400">{data?.createdAt}</div>
      </div>
      {data?.body && <h2 className="mb-4">{data?.body}</h2>}
      {data?.image && (
        <img src={data?.image} className="w-full rounded-md" alt={data?.body} />
      )}

      {comments?.map((comment) => (
        <PostComment key={comment._id} comment={comment} />
      ))}

      {/* {data?.data?.topComment.map((comment) => (
        <PostComment key={comment.id} comment={comment} />
      ))} */}
      {/* <PostComment comment={data?.topComment} /> */}
    </div>
  );
  // console.log(data);
};

export default PostDetails;
