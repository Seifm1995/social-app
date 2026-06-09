import React from "react";
import style from "./PostDetails.module.css";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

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

  console.log(data);

  return (
    <div
              
              className="w-full my-8 md:w-[80%] lg:w-[60%] rounded-md bg-slate-200 p-4 mx-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                  <img
                    className="size-10 rounded-full"
                    src={post.user.photo}
                    alt=""
                  />
                  <p>{post.user.name}</p>
                </div>
                <div className="text-xs text-slate-400">{post.createdAt}</div>
              </div>
              {post.body && <h2 className="mb-4">{post.body}</h2>}
              {post.image && (
                <img
                  src={post.image}
                  className="w-full rounded-md"
                  alt={post.body}
                />
              )}
              <PostComment comment={post.topComment} />
            </div>
  );
};

export default PostDetails;
