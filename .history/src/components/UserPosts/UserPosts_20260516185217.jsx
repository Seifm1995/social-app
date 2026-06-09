import React from "react";
import style from "./UserPosts.module.css";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
import PostComment from "../PostComment/PostComment";
import CreatCommentModal from "../CreatCommentModal/CreatCommentModal";

const UserPosts = ({ id }) => {
  function getUserPosts() {
    return axios.get(`https://route-posts.routemisr.com/users/${id}/posts`, {
      headers: {
        token: localStorage.getItem("userToken"),
      },
    });
  }

  let { data, isError, isLoading, error } = useQuery({
    queryKey: ["userPosts", id],
    queryFn: getUserPosts,
    enabled: !!id,
    select: (data) => data?.data?.data?.posts,
  });

 if (isLoading) return <p className="text-center mt-8">Loading...</p>;
  if (isError) return <p className="text-center mt-8 text-red-500">Error loading posts</p>;

  return (
    <>
      {
        /* posts */ data?.data?.data?.posts.map((post) => (
          // console.log(data),
          <div
            key={post._id}
            className="w-full my-8 md:w-[80%] lg:w-[60%] rounded-md bg-slate-200 p-4 mx-auto"
          >
            <Link to={`/postdetails/${post?._id}`}>
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                  <img
                    className="size-10 rounded-full"
                    src={post?.user.photo}
                    alt=""
                  />
                  <p>{post?.user.name}</p>
                </div>
                <div className="text-xs text-slate-400">{post?.createdAt}</div>
              </div>
              {post?.body && <h2 className="mb-4">{post?.body}</h2>}
              {post?.image && (
                <img
                  src={post?.image}
                  className="w-full rounded-md"
                  alt={post?.body}
                />
              )}
              {data?.data?.data?.posts && (
                <PostComment comment={post?.topComment} />
              )}
            </Link>
            {data?.data?.data?.posts && <CreatCommentModal postId={post?._id} />}
          </div>
        ))
      }
    </>
  );
};

export default UserPosts;
