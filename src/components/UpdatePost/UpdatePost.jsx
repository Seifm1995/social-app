// import React, { useState } from "react";
// import style from "./UpdatePost.module.css";
// import { useForm } from "react-hook-form";
// import axios from "axios";

// export default function UpdatePost({ id }) {
//   const [isShow, setIsShow] = useState(false);
//   const form = useForm({
//     defaultValues: {
//       body: "",
//       image: "",
//     },
//   });

//   const { register, handleSubmit } = form;

//   async function handleUpdate(value) {
//     console.log(value);
//     setIsShow(false);
//     // console.log(postId);
//   }

//   function toggleShow() {
//     setIsShow(true);
//   }

//   return (
//     <>
//       <button
//         onClick={toggleShow}
//         data-modal-target="authentication-modal"
//         data-modal-toggle="authentication-modal"
//         className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
//         type="button"
//       >
//         Update Post
//       </button>
//       {isShow && (
//         <div
//           id="authentication-modal"
//           // tabindex="-1"
//           aria-hidden="true"
//           className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
//         >
//           <div className="relative p-4 w-full max-w-md max-h-full">
//             <div className="relative bg-neutral-primary-soft border border-default rounded-base shadow-sm p-4 md:p-6">
//               <div className="flex items-center justify-between border-b border-default pb-4 md:pb-5">
//                 <h3 className="text-lg font-medium text-heading">
//                   Update Post
//                 </h3>
//                 <button
//                   type="button"
//                   onClick={() => setIsShow(false)}
//                   className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
//                   // data-modal-hide="authentication-modal"
//                 >
//                   <i className="fas fa-close cursor-pointer"></i>
//                   {/* <svg
//                     className="w-5 h-5"
//                     aria-hidden="true"
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="24"
//                     height="24"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       stroke="currentColor"
//                       stroke-linecap="round"
//                       stroke-linejoin="round"
//                       stroke-width="2"
//                       d="M6 18 17.94 6M18 18 6.06 6"
//                     />
//                   </svg> */}
//                   <span className="sr-only">Close modal</span>
//                 </button>
//               </div>
//               <form onSubmit={handleSubmit(handleUpdate)} className="pt-4 md:pt-6">
//                 <div className="mb-4">
//                   <label
//                     htmlFor="comment"
//                     className="block mb-2.5 text-sm font-medium text-heading"
//                   >
//                     Add Text
//                   </label>
//                   <input
//                     type="text"
//                     {...register("body")}
//                     id="comment"
//                     className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
//                     placeholder="Post Details..."
//                   />
//                 </div>
//                 <div>
//                   <label
//                     className="bg-red-400 text-center block p-4 cursor-pointer"
//                     htmlFor="image"
//                   >
//                     <i className="fa-2x1 fa-solid fa-image"></i>
//                   </label>
//                   <input
//                     type="file"
//                     {...register("image")}
//                     id="image"
//                     className="hidden bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand w-full px-3 py-2.5 shadow-xs placeholder:text-body"
//                     placeholder="•••••••••"
//                   />
//                 </div>
//                 <br />
//                 <button
//                   onClick={() => setIsShow(false)}
//                   type="submit"
//                   className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3"
//                 >
//                   Update Post
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

import React, { useState } from "react";
import { createPortal } from "react-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function UpdatePost({ id }) {
  const [isShow, setIsShow] = useState(false);
  let queryClient = useQueryClient();
  const { register, handleSubmit } = useForm({
    defaultValues: { body: "", image: "" },
  });

  async function handleUpdate(value) {
    // console.log(value.body);
    // console.log(value.image[0]);
    setIsShow(false);
    let myData = new FormData();
    myData.append("body", value.body);
    myData.append("image", value.image[0]);

    axios
      .put(`https://route-posts.routemisr.com/posts/${id}`, myData, {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      })
      .then((res) => {
        // console.log(res);
        toast.success("post updated successfully");
        queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      })
      .catch((err) => {
        // console.log(err);
        toast.error("can't update post");
      });
  }
  return (
    <>
      <button
        onClick={() => setIsShow(true)}
        type="button"
        className="w-full text-white bg-brand border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium font-medium rounded-base text-sm px-4 py-2.5"
      >
        Update Post
      </button>

      {isShow &&
        createPortal(
          <div className="flex overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full h-full">
            <div className="relative p-4 w-full max-w-md">
              <div className="relative bg-neutral-primary-soft border border-default rounded-base shadow-sm p-4 md:p-6">
                <div className="flex items-center justify-between border-b border-default pb-4 md:pb-5">
                  <h3 className="text-lg font-medium text-heading">
                    Update Post
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsShow(false)}
                    className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
                  >
                    <i className="fas fa-close cursor-pointer"></i>
                  </button>
                </div>

                <form
                  onSubmit={handleSubmit(handleUpdate)}
                  className="pt-4 md:pt-6"
                >
                  <div className="mb-4">
                    <label
                      htmlFor="body"
                      className="block mb-2.5 text-sm font-medium text-heading"
                    >
                      Add Text
                    </label>
                    <input
                      type="text"
                      {...register("body")}
                      id="body"
                      className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                      placeholder="Post Details..."
                    />
                  </div>

                  <div>
                    <label
                      className="bg-red-400 text-center block p-4 cursor-pointer"
                      htmlFor="image"
                    >
                      <i className="fa-solid fa-image"></i>
                    </label>
                    <input
                      type="file"
                      {...register("image")}
                      id="image"
                      className="hidden"
                    />
                  </div>
                  <br />

                  <button
                    type="submit"
                    className=" text-white bg-brand border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium font-medium rounded-base text-sm px-4 py-2.5 w-full mb-3"
                  >
                    Update Post
                  </button>
                </form>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
