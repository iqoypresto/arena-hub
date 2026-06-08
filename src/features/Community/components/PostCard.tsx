import { Card } from "../../../components/ui";

import { FaHeart, FaRegBookmark, FaRegComment } from "react-icons/fa";

import type { Post } from "../types";

interface Props {
  post: Post;

  authenticated?: boolean;

  compact?: boolean;
}
const postTypeLabel = {
  experience: "🏀 Experience",
  teammates: "👥 Find Teammates",
  review: "⭐ Venue Review",
};

export default function PostCard({
  post,
  authenticated = false,
  compact = false,
}: Props) {
  return (
    <Card
      className={`
        overflow-hidden

        ${compact ? "p-0" : "p-0"}
      `}
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-5">
        <img
          src={post.author.avatar}
          alt={post.author.name}
          className="
            h-12
            w-12
            rounded-full
            object-cover
          "
        />

        <div>
          <h4 className="font-semibold">{post.author.name}</h4>

          <div className="flex items-center gap-2">
            <p className="text-sm text-slate-500">{post.category}</p>

            <span className="text-slate-300">•</span>

            <p className="text-xs font-medium text-lime-600">
              {postTypeLabel[post.type]}
            </p>
          </div>
        </div>
      </div>

      {/* Image */}
      {!compact && post.image && (
        <img
          src={post.image}
          alt=""
          className="
            h-96
            w-full
            object-cover
          "
        />
      )}

      {/* Content */}
      <div className="p-5">
        {post.type === "teammates" && (
          <div
            className="
      mb-4
      flex
      flex-wrap
      gap-3
    "
          >
            <span
              className="
        rounded-full
        bg-blue-50
        px-3
        py-1
        text-sm
        font-medium
        text-blue-700
      "
            >
              👥 {post.playersNeeded} Players Needed
            </span>

            <span
              className="
        rounded-full
        bg-amber-50
        px-3
        py-1
        text-sm
        font-medium
        text-amber-700
      "
            >
              📍 {post.location}
            </span>
          </div>
        )}
        {post.type === "review" && (
          <div
            className="
      mb-4
      flex
      items-center
      gap-3
    "
          >
            <span
              className="
        rounded-full
        bg-yellow-50
        px-3
        py-1
        text-sm
        font-medium
        text-yellow-700
      "
            >
              ⭐ {post.rating}/5
            </span>

            <span
              className="
        text-sm
        text-slate-500
      "
            >
              {post.venueName}
            </span>
          </div>
        )}
        <p
          className={`
            leading-relaxed

            ${compact ? "line-clamp-2" : ""}
          `}
        >
          {post.caption}
        </p>

        <div
          className="
            mt-5
            flex
            items-center
            gap-6
            text-slate-500
          "
        >
          <div className="flex items-center gap-2">
            <FaHeart />

            {post.likes}
          </div>

          <div className="flex items-center gap-2">
            <FaRegComment />

            {post.comments}
          </div>

          {authenticated && <FaRegBookmark />}
        </div>

        {!authenticated && (
          <p
            className="
              mt-4
              text-sm
              text-lime-600
            "
          >
            Login to interact
          </p>
        )}

        <p
          className="
            mt-4
            text-xs
            text-slate-400
          "
        >
          {post.createdAt}
        </p>
      </div>
    </Card>
  );
}
