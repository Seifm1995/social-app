import React, { useState } from "react";
import style from "./ChangePasswordModal.module.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify"; // كانت ناقصة!

export default function ChangePasswordModal() {
  const [isShow, setIsShow] = useState(false);
  const form = useForm({
    defaultValues: {
      password: "",
      newPassword: "",
    },
  });

  let { register, handleSubmit } = form;

  function changeShow() {
    setIsShow(!isShow);
  }

  function handleChangePassword(values) {
    axios
      .patch(
        `https://route-posts.routemisr.com/users/change-password`,
        values,
        {
          headers: { token: localStorage.getItem("userToken") },
        },
      )
      .then((res) => {
        console.log(res);
        if (res.data.message === "success") {
          localStorage.setItem("userToken", res.data.data.token);
          toast.success("Password changed successfully");
          changeShow(); // إغلاق المودال بعد النجاح
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to change password");
      });
  }

  return (
    <>
      <div>
        {/* ✅ شيلنا data-modal-target و data-modal-toggle */}
        <button
          onClick={changeShow}
          className="cursor-pointer text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          type="button"
        >
          Change Password
        </button>
        {isShow && (
          // ✅ أضفنا flex و bg-black/50 للـ overlay
          <div
            id="authentication-modal"
            tabIndex={-1}
            aria-hidden="true"
            className="flex overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full bg-black/50"
          >
            <div className="relative p-4 w-full max-w-md max-h-full">
              <div className="relative bg-neutral-primary-soft border border-default rounded-base shadow-sm p-4 md:p-6">
                <div className="flex items-center justify-between border-b border-default pb-4 md:pb-5">
                  <h3 className="text-lg font-medium text-heading">
                    Change Password
                  </h3>
                  {/* ✅ شيلنا data-modal-hide */}
                  <button
                    onClick={changeShow}
                    type="button"
                    className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
                  >
                    <i className="fas fa-close"></i>
                    <span className="sr-only">Close modal</span>
                  </button>
                </div>
                {/* ✅ شيلنا action="#" */}
                <form
                  onSubmit={handleSubmit(handleChangePassword)}
                  className="pt-4 md:pt-6"
                >
                  <div className="mb-4">
                    <label
                      htmlFor="password"
                      className="block mb-2.5 text-sm font-medium text-heading"
                    >
                      Your Current Password
                    </label>
                    <input
                      type="password"
                      {...register("password")}
                      id="password"
                      className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                      placeholder="•••••••••"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="newPassword"
                      className="block mb-2.5 text-sm font-medium text-heading"
                    >
                      Your New Password
                    </label>
                    <input
                      type="password"
                      {...register("newPassword")}
                      id="newPassword"
                      className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                      placeholder="•••••••••"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3"
                  >
                    Change Your Password
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
