import React from "react";
import style from "./UserPosts.module.css";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const UserPosts = ({ id }) => {
  function getUserPosts() {
    return axios.get(
      `https://route-posts.routemisr.com/users/${id}/posts`,
      {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      },
    );
  }

  let { data, isError, isLoading, error } = useQuery({
    queryKey: ["userPosts", id],
    queryFn: getUserPosts,
    enabled: !!id,
    select : (data) => data?.data?.data?.posts,
  });

  console.log(data?.data?.data?.posts);

  return <div>UserPosts</div>;
};

export default UserPosts;
