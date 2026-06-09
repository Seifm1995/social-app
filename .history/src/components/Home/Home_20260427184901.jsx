import React from "react";
import style from "./Home.module.css";
import { useContext } from "react";
import { CounterContext } from "./../../Context/CounterContext";
import { PostContext } from "../../Context/PostContext";
import { useEffect } from "react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
Error handled by React Router default ErrorBoundary: ReferenceError: PostComment is not defined
    at Home.jsx:85:14
    at Array.map (<anonymous>)
    at Home (Home.jsx:61:26)
installHook.js:1 
 Error handled by React Router default ErrorBoundary: ReferenceError: PostComment is not defined
    at Home.jsx:85:14
    at Array.map (<anonymous>)
    at Home (Home.jsx:61:26)
installHook.js:1 
 Error handled by React Router default ErrorBoundary: ReferenceError: PostComment is not defined
    at Home.jsx:85:14
    at Array.map (<anonymous>)
    at Home (Home.jsx:61:26)
installHook.js:1 
 Error handled by React Router default ErrorBoundary: ReferenceError: PostComment is not defined
    at Home.jsx:85:14
    at Array.map (<anonymous>)
    at Home (Home.jsx:61:26)
installHook.js:1 
 ReferenceError: PostComment is not defined
    at Home.jsx:85:14
    at Array.map (<anonymous>)
    at Home (Home.jsx:61:26)


The above error occurred in the <Home> component.

React will try to recreate this component tree from scratch using the error boundary you provided, RenderErrorBoundary.
installHook.js:1 
 React Router caught the following error during render ReferenceError: PostComment is not defined
    at Home.jsx:85:14
    at Array.map (<anonymous>)
    at Home (Home.jsx:61:26)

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
          <div  
            key={post.id}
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
            <PostComment comment={post.comment?.[0]} />
          </div>
        ))
      }
    </>
  );
}
