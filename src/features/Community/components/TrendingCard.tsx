import { Card } from "../../../components/ui";

import { trendingTopics } from "../data/posts";

export default function TrendingCard() {
  return (
    <Card>
      <h3 className="text-lg font-bold">Trending</h3>

      <div className="mt-4 space-y-3">
        {trendingTopics.map((topic) => (
          <button
            key={topic.id}
            className="
                block
                text-left
                text-lime-600
                hover:underline
              "
          >
            {topic.tag}
          </button>
        ))}
      </div>
    </Card>
  );
}
