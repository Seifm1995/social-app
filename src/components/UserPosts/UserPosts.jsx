import React from "react";
import style from "./UserPosts.module.css";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
import PostComment from "../PostComment/PostComment";
import CreatCommentModal from "../CreatCommentModal/CreatCommentModal";
import UpdatePost from "../UpdatePost/UpdatePost";
import toast from "react-hot-toast";

const UserPosts = ({ id }) => {
  const queryClient = useQueryClient();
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

  function deletePost(postId) {
    // console.log(postId);
    axios
      .delete(`https://route-posts.routemisr.com/posts/${postId}`, {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      })
      .then((res) => {
        if (res.data.message === "post deleted successfully") {
          toast.success("post deleted successfully")
          queryClient.invalidateQueries({ queryKey: ["userPosts"] });
        }
      })
      .catch((err) => {
        toast.error(err.response.data.errors);
      });
  }

  return (
    <>
      {
        /* posts */ data?.map((post) => (
          // console.log(data),
          <div
            key={post.id}
            className="w-full my-8 md:w-[80%] lg:w-[60%] rounded-md bg-slate-200 p-4 mx-auto"
          >
            <Link to={`/postdetails/${post?.id}`}>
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
              {post?.topComment && <PostComment comment={post?.topComment} />}
            </Link>
            <CreatCommentModal postId={post?.id} />
            <UpdatePost id={post?.id} />
            <button
              onClick={() => deletePost(post?.id)}
              className="bg-red-500 text-white w-full rounded-sm p-3 my-4 cursor-pointer"
            >
              Delete Post
            </button>
          </div>
        ))
      }
    </>
  );
};

export default UserPosts;
