import { useMemo, useState } from "react";

import PageTransition from "../../../components/layout/PageTransition";

import { EmptyState, Button } from "../../../components/ui";

import CategoryPills from "../../../features/Community/components/CategoryPills";

import CreatePostPrompt from "../../../features/Community/components/CreatePostPrompt";

import PostCard from "../../../features/Community/components/PostCard";

import TrendingCard from "../../../features/Community/components/TrendingCard";

import TopPlayersCard from "../../../features/Community/components/TopPlayersCard";
import { Link } from "react-router";
import { useCommunity } from "@/features/Community/hooks/useCommunity";

export default function PrivateCommunity() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { posts } = useCommunity();

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") {
      return posts;
    }

    return posts.filter((post) => post.category === selectedCategory);
  }, [posts, selectedCategory]);

  return (
    <PageTransition>
      <div className="space-y-10">
        {/* Categories */}
        <CategoryPills
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <div
          className="
            grid
            gap-8

            xl:grid-cols-[1fr_320px]
          "
        >
          <main>
            <CreatePostPrompt />

            <div className="mt-8 space-y-8">
              {filteredPosts.length === 0 ? (
                <EmptyState
                  title="No Posts Found"
                  description="No posts available in this category."
                  action={
                    <Link to="/app/community/create-post">
                      <Button>Create Post</Button>
                    </Link>
                  }
                />
              ) : (
                filteredPosts.map((post) => (
                  <PostCard key={post.id} post={post} authenticated />
                ))
              )}
            </div>
          </main>

          <aside className="space-y-6">
            <TrendingCard />

            <TopPlayersCard />
          </aside>
        </div>
      </div>
    </PageTransition>
  );
}
