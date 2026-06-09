import React from "react";
import style from "./Profile.module.css";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import UserPosts from "../UserPosts/UserPosts";
import ChangePasswordModal from "../ChangePasswordModal/ChangePasswordModal";
import UploadProfilePhoto from "../UploadProfilePhoto/UploadProfilePhoto";
import UpdatePost from "../../../.history/src/components/UpdatePost/UpdatePost_20260517122049";
UpdatePost
export default function Profile() {
  function getUserData() {
    return axios.get(`https://route-posts.routemisr.com/users/profile-data`, {
      headers: {
        token: localStorage.getItem("userToken"),
      },
    });
  }

  let { data, isError, error, isLoading } = useQuery({
    queryKey: ["userData"],
    queryFn: getUserData,
    select: (data) => data?.data?.data?.user,
  });

  // console.log(data);

  return (
    <>
      <div className="w-full md:w-[80%] lg:w-[60%] mx-auto text-center border-2 border-slate-800 rounded-lg p-4 mt-12">
        <img src={data?.photo} className="rounded size-12.5 mx-auto" alt="" />
        <p>Name: {data?.name}</p>
        <p>Gender: {data?.gender}</p>
        <p>Email: {data?.email}</p>
        <p>Birthday: {data?.dateOfBirth}</p>
      </div>
      <div className="flex flex-col items-center justify-center gap-3 w-full md:w-[80%] lg:w-[60%] mx-auto text-center border-2 border-slate-800 rounded-lg p-4 mt-12">
        <ChangePasswordModal />
        <UploadProfilePhoto />
      </div>
      {data && <UserPosts id={data?._id} />}
    </>
  );
}

// export default function Profile() {
//   function getAllPosts() {
//     return axios.get(`https://route-posts.routemisr.com/posts?limit=50`, {
//       headers: {
//         token: localStorage.getItem("userToken"),
//       },
//     });
//   }

//   let { data, isError, isLoading, error } = useQuery({
//     queryKey: ["getPosts"],
//     queryFn: getAllPosts,

//   });

//   if (isError) {
//     return <h3>{error.message}</h3>;
//   }

//   if (isLoading) {
//     return <div className ="spinner"></div>;
//   }

//   return (
//     <>
//       {
//         /* posts */ data?.data?.data?.posts.map((post) => (
//           <div
//             key={post.id}
//             className="w-full my-8 md:w-[80%] lg:w-[60%] rounded-md bg-slate-200 p-4 mx-auto"
//           >
//             <div className="flex justify-between items-center mb-4">
//               <div className="flex items-center gap-4">
//                 <img
//                   className="size-10 rounded-full"
//                   src={post.user.photo}
//                   alt=""
//                 />
//                 <p>{post.user.name}</p>
//               </div>
//               <div className="text-xs text-slate-400">{post.createdAt}</div>
//             </div>
//             {post.body && <h2 className="mb-4">{post.body}</h2>}
//             {post.image && (
//               <img
//                 src={post.image}
//                 className="w-full rounded-md"
//                 alt={post.body}
//               />
//             )}
//           </div>
//         ))
//       }
//     </>
//   );
// }
