import React from "react";
import style from "./UserPosts.module.css";

const UserPosts = () => {
  
  function getUserPosts() {
    return axios.get(`https://route-posts.routemisr.com/users/69e096a840873fb7bd20390a/posts`, {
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
