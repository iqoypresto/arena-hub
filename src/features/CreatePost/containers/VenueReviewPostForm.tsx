import { useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui";

import VenueReviewForm from "../components/VenueReviewForm";

import {
  venueReviewSchema,
  type VenueReviewFormData,
} from "@/lib/validations/community/venueReview.schema";

import { useCreatePost } from "../hooks/useCreatePost";

export default function VenueReviewPostForm() {
  const { publishPost } = useCreatePost();

  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VenueReviewFormData>({
    resolver: zodResolver(venueReviewSchema),

    defaultValues: {
      venueId: "",
      rating: 1,
      review: "",
    },
  });

  const handleImageChange = (file: File | null) => {
    if (!file) return;

    setPreviewImage(URL.createObjectURL(file));
  };

  const onSubmit = (data: VenueReviewFormData) => {
    publishPost({
      id: Date.now(),

      type: "review",

      author: {
        name: "Muhammad Rifqi",

        avatar: "https://i.pravatar.cc/150?img=10",
      },

      category: "Venue Review",

      caption: data.review,

      venueName: data.venueId,

      rating: data.rating,

      image: previewImage ?? undefined,

      likes: 0,

      comments: 0,

      createdAt: "Just now",
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <VenueReviewForm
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
        <p className="text-sm text-slate-500">Draft saved locally</p>

        <Button type="submit" size="lg" className="min-w-45">
          Publish Post
        </Button>
      </div>
    </form>
  );
}
