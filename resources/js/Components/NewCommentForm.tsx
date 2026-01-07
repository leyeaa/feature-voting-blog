import { Feature } from "@/types";
import React, { FormEventHandler } from "react";
import TextAreaInput from "./TextAreaInput";
import { useForm } from "@inertiajs/react";
import PrimaryButton from "./PrimaryButton";
import { can } from "@/helpers";
import { usePage } from "@inertiajs/react";

export default function NewCommentForm({ feature }: { feature: Feature }) {
  const { data, setData, post, processing } = useForm({
    comment: "",
  });
  const user = usePage().props.auth.user;
  if (!can(user, "manage_comments")) {
    return (
      <div className="text-xl text-gray-600 text-center">
        You don't have permission to leave comments
      </div>
    );
  }

  const createComment: FormEventHandler = (ev) => {
    ev.preventDefault();
    post(route("comment.store", feature.id), {
      preserveScroll: true,
      preserveState: true,
      onSuccess: () => setData("comment", ""),
    });
  };
  return (
    <form
      onSubmit={createComment}
      className="flex items-center py-2 rounded-lg bg-gray-50 dark:bg-gray-800 mb-4"
    >
      <TextAreaInput
        rows={1}
        value={data.comment}
        onChange={(e) => setData("comment", e.target.value)}
        className="mt-1 block w-full"
        placeholder="Your comment"
      ></TextAreaInput>
      <PrimaryButton disabled={processing}>Comment</PrimaryButton>
    </form>
  );
}
