import React from "react";
import style from "./Home.module.css";
import { useContext } from "react";
import { CounterContext } from "./../../Context/CounterContext";
import { PostContext } from "../../Context/PostContext";
import { useEffect } from "react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import PostComment from "../PostComment/PostComment";
import { Link } from "react-router-dom";
import CreatCommentModal from "../CreatCommentModal/CreatCommentModal";
import { initFlowbite } from "flowbite";
initFlowbite

export default function Home() {
  // let {counter, changeCounter} = useContext(CounterContext);

  // let { getAllPosts } = useContext(PostContext);
  // const [posts, setposts] = useState([]);

  // async function getPosts() {
  //   let res = await getAllPosts();
  //   if (res.length) {
  //     setposts(res);
  //     console.log(res);
  //   }
  // }

  // useEffect(() => {
  //   getPosts();
  // }, []);

  function getAllPosts() {
    return axios.get(`https://route-posts.routemisr.com/posts?limit=50`, {
      headers: {
        token: localStorage.getItem("userToken"),
      },
    });
  }

  let { data, isError, isLoading, error } = useQuery({
    queryKey: ["getPosts"],
    queryFn: getAllPosts,
    staleTime: 20000,
    // retry: 3,
    // retryDelay: 3000,
    // refetchInterval: 2000,
    // refetchIntervalInBackground: true,
    // refetchOnWindowFocus: true,
    // gcTime: 8000,
    select: (data) => data?.data?.data?.posts,
  });

  if (isError) {
    return <h3>{error.message}</h3>;
  }

  if (isLoading) {
    return <div className="spinner"></div>;
  }
  return (
    <>
      {
        /* posts */ data.map((post) => (
          // console.log(data),
          <div
            key={post.id}
            className="w-full my-8 md:w-[80%] lg:w-[60%] rounded-md bg-slate-200 p-4 mx-auto"
          >
            <Link to={`/postdetails/${post.id}`}>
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
            </Link>
            <CreatCommentModal />
          </div>
        ))
      }
    </>
  );
}
