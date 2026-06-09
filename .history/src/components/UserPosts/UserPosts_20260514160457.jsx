import React from "react";
import style from "./UserPosts.module.css";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";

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

  console.log(data);

  return (
    <>
      {
        /* posts */ data?.data?.data?.posts.map((post) => (
          // console.log(data),
          <div
            key={post.id}
            className="w-full my-8 md:w-[80%] lg:w-[60%] rounded-md bg-slate-200 p-4 mx-auto"
          >
            <Link to={`/postdetails/${?.id}`}>
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                  <img
                    className="size-10 rounded-full"
                    src={?.user.photo}
                    alt=""
                  />
                  <p>{?.user.name}</p>
                </div>
                <div className="text-xs text-slate-400">{?.createdAt}</div>
              </div>
              {?.body && <h2 className="mb-4">{?.body}</h2>}
              {?.image && (
                <img
                  src={?.image}
                  className="w-full rounded-md"
                  alt={?.body}
                />
              )}
              <PostComment comment={?.topComment} />
            </Link>
            <CreatCommentModal postId={?.id} />
          </div>
        ))
      }
    </>
  );
};

export default UserPosts;
