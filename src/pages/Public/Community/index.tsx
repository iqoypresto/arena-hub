import { useMemo, useState } from "react";
import { Link } from "react-router";

import { SectionHeader, Button, EmptyState } from "../../../components/ui";

import CategorySidebar from "../../../features/Community/components/CategorySidebar";
import TrendingCard from "../../../features/Community/components/TrendingCard";
import TopPlayersCard from "../../../features/Community/components/TopPlayersCard";

import PostCard from "../../../features/Community/components/PostCard";

import { categories } from "../../../features/Community/data/posts";
import PageTransition from "../../../components/layout/PageTransition";
import FadeIn from "../../../components/animations/FadeIn";

import JoinCommunityBanner from "../../../features/Community/components/JoinCommunityBanner";
import { useCommunity } from "@/features/Community/hooks/useCommunity";

export default function Community() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { posts } = useCommunity();
  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") {
      return posts;
    }

    return posts.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <PageTransition>
      <section className="py-16">
        <div className="container-custom">
          <FadeIn>
            <SectionHeader
              badge="Arena Community"
              title="Connect Through Sports"
              description="Bagikan pengalaman olahraga, cari teman bermain, dan temukan inspirasi dari komunitas ArenaHub."
              align="left"
            />
          </FadeIn>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Left Sidebar */}
            <aside className="hidden lg:col-span-2 lg:block">
              <CategorySidebar
                selected={selectedCategory}
                onSelect={setSelectedCategory}
              />
            </aside>

            {/* Feed */}
            <main className="lg:col-span-7 overflow-hidden">
              {/* Mobile Categories */}
              <div className="mb-6 flex gap-3 overflow-x-auto lg:hidden">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm transition ${selectedCategory === category.name ? "border-lime-400 bg-lime-400 text-black" : "border-slate-200 bg-white"}`}
                  >
                    {category.icon}
                    <span className="ml-2">{category.name}</span>
                  </button>
                ))}
              </div>
              <JoinCommunityBanner />
              <div className="mt-8 space-y-8">
                {filteredPosts.length === 0 ? (
                  <EmptyState
                    title="No Posts Found"
                    description="Belum ada postingan pada kategori ini."
                    action={
                      <Link to="/login">
                        <Button>Join Community</Button>
                      </Link>
                    }
                  />
                ) : (
                  filteredPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))
                )}
              </div>
            </main>

            {/* Right Sidebar */}
            <aside className="space-y-6 lg:col-span-3">
              <TrendingCard />
              <TopPlayersCard />
            </aside>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
