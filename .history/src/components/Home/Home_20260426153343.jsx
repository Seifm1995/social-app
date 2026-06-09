import React from "react";
import style from "./Home.module.css";
import { useContext } from "react";
import { CounterContext } from "./../../Context/CounterContext";
import { PostContext } from "../../Context/PostContext";
import { useEffect } from "react";
import { useState } from "react";

export default function Home() {
  // let {counter, changeCounter} = useContext(CounterContext);
  let { getAllPosts } = useContext(PostContext);
  const [posts, setposts] = useState([]);

  async function getPosts() {
    let res = await getAllPosts();
    if (res.length) {
      setposts(res.data.data.posts);
      console.log(res);
    }
  }

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <>
      {posts.map((post) => (
        <div
          key={post.id}
          className="w-full md:w-[80%] lg:w-[60%] my-8 rounded-md bg-slate-200 p-4 mx-auto"
        >
          <h2 className="mb-4">{post.body}</h2>
          <img src={post.image} className="w-full rounded-md" alt={post.body} />
        </div>
      ))}
    </>
  );
}
