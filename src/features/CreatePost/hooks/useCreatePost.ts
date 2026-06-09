import { useNavigate } from "react-router";

import { useCommunity } from "@/features/Community/hooks/useCommunity";

import type { Post } from "@/features/Community/types";

export function useCreatePost() {
  const { addPost } = useCommunity();

  const navigate = useNavigate();

  const publishPost = (post: Post) => {
    addPost(post);

    navigate("/app/community");
  };

  return {
    publishPost,
  };
}