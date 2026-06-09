import React from "react";
import style from "./UserPosts.module.css";

const UserPosts = () => {
  
  function getUserPosts() {
    return axios.get(`https://route-posts.routemisr.com/posts?limit=50`, {
      headers: {
        token: localStorage.getItem("userToken"),
      },
    });
      }

      let { data, isError, isLoading, error } = useQuery({
        queryKey: ["userPosts"],
        queryFn: getUserPosts,
      });

      console.log(data);
      

  return <div>UserPosts</div>;
};

export default UserPosts;
