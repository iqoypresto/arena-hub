import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui";

import FindTeammatesForm from "../components/FindTeammatesForm";

import {
  teammatesSchema,
  type TeammatesFormData,
} from "@/lib/validations/community/teammates.schema";

import { useCreatePost } from "../hooks/useCreatePost";

export default function TeammatesPostForm() {
  const { publishPost } = useCreatePost();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TeammatesFormData>({
    resolver: zodResolver(teammatesSchema),

    defaultValues: {
      sport: "",
      location: "",
      playersNeeded: 1,
      description: "",
    },
  });

  const onSubmit = (data: TeammatesFormData) => {
    publishPost({
      id: Date.now(),

      type: "teammates",

      author: {
        name: "Muhammad Rifqi",
        avatar: "https://i.pravatar.cc/150?img=10",
      },

      category: data.sport,

      caption: data.description,

      location: data.location,

      playersNeeded: data.playersNeeded,

      likes: 0,

      comments: 0,

      createdAt: "Just now",
    });
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <FindTeammatesForm register={register} errors={errors} />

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
