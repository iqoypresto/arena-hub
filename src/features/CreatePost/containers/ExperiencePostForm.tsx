import { useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui";

import ExperienceForm from "../components/ExperienceForm";

import {
  experienceSchema,
  type ExperienceFormData,
} from "@/lib/validations/community/experience.schema";

import { useCreatePost } from "../hooks/useCreatePost";

export default function ExperiencePostForm() {
  const [previewImage, setPreviewImage] =
    useState<string | null>(null);

  const { publishPost } =
    useCreatePost();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ExperienceFormData>({
    resolver:
      zodResolver(experienceSchema),

    defaultValues: {
      category: "",
      caption: "",
    },
  });

  const handleImageChange = (
    file: File | null
  ) => {
    if (!file) return;

    setPreviewImage(
      URL.createObjectURL(file)
    );
  };

  const onSubmit = (
    data: ExperienceFormData
  ) => {
    publishPost({
      id: Date.now(),

      type: "experience",

      author: {
        name: "Muhammad Rifqi",
        avatar:
          "https://i.pravatar.cc/150?img=10",
      },

      category: data.category,

      caption: data.caption,

      image:
        previewImage ?? undefined,

      likes: 0,

      comments: 0,

      createdAt: "Just now",
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8"
    >
      <ExperienceForm
        register={register}
        errors={errors}
        onImageChange={handleImageChange}
      />

      <div
        className="
          flex
          items-center
          justify-between
          pt-6
        "
      >
        <p className="text-sm text-slate-500">
          Draft saved locally
        </p>

        <Button
          type="submit"
          size="lg"
          className="min-w-45"
        >
          Publish Post
        </Button>
      </div>
    </form>
  );
}