import { useCommunity } from "@/features/Community/hooks/useCommunity";
import { Link } from "react-router";


export default function CommunityPreview() {
  const { posts } = useCommunity();
  const recentPosts = posts.slice(0, 3);

  return (
    <div
      className="
        rounded-4xl
        bg-white
        p-6
        shadow-sm
      "
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Community Activity</h2>

        <Link
          to="/app/community"
          className="
            text-sm
            font-medium
            text-lime-600
          "
        >
          View All
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {recentPosts.map((post) => (
          <div
            key={post.id}
            className="
              rounded-2xl
              border
              border-slate-100
              p-4
            "
          >
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="
                  h-10
                  w-10
                  rounded-full
                  object-cover
                "
              />

              <div>
                <h3 className="font-medium">{post.author.name}</h3>

                <p className="text-xs text-slate-500">{post.category}</p>
              </div>
            </div>

            <p
              className="
                mt-3
                line-clamp-2
                text-sm
                text-slate-600
              "
            >
              {post.caption}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
