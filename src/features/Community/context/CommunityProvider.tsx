import {
  createContext,
  useState,
  type ReactNode,
} from "react";

import { mockPosts } from "../data/mockPosts";

import type { Post } from "../types";

interface CommunityContextType {
  posts: Post[];

  addPost: (post: Post) => void;
}

export const CommunityContext =
  createContext<CommunityContextType | null>(
    null
  );

interface Props {
  children: ReactNode;
}

export default function CommunityProvider({
  children,
}: Props) {
  const [posts, setPosts] =
    useState<Post[]>(mockPosts);

  const addPost = (post: Post) => {
    setPosts((prev) => [post, ...prev]);
  };

  return (
    <CommunityContext.Provider
      value={{
        posts,
        addPost,
      }}
    >
      {children}
    </CommunityContext.Provider>
  );
}