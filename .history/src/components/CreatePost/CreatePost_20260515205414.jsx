import React from "react";
import style from "./CreatePost.module.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

export default function CreatePost() {
  let form = useForm({
    defaultValues: {
      body: "",
      image: "",
    },
  });

  let { register, handleSubmit } = form;
  async function handleAddPost(values) {
    // console.log(values.body);
    // console.log(values.image[0]);

    let myData = new FormData();
    myData.append("body", values.body);
    myData.append("image", values.image[0]);
    // console.log("hello world");

    try {
      let response = await axios.post(
        `https://route-posts.routemisr.com/posts`,
        myData,
        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        },
      );
      if (response.data.message === "success") {
        // console.log(response);
        toast.success(response.data.message);
      }
    } catch (err) {
      // console.log(err.data.data.message);
      toast.error(err.response.data.message);
    }
  }
  return (
    <>
      <div className="w-full md:w-[60%] lg:w-[80%] mx-auto bg-slate-200 p-4 rounded-lg my-12 ">
        <form onSubmit={handleSubmit(handleAddPost)}>
          <div>
            <input
              type="text"
              {...register("body")}
              className="w-full border-4 border-slate-400 rounded-lg p-4"
              placeholder="What's on your mind?"
            />
          </div>
          <div className="my-4">
            <label
              htmlFor="photo"
              className="rounded-full bg-red-500 w-full block p-4 text-center cursor-pointer"
            >
              <i className="fa-solid fa-image fa-2x1"></i>
            </label>
            <input
              type="file"
              className="hidden"
              id="photo"
              {...register("image")}
            />
          </div>
          <div>
            <button className="bg-blue-600 text-white w-full p-3 rounded-lg cursor-pointer">
              Add Post
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
