import { Link } from "react-router";

import { Card } from "../../../components/ui";
import { Button } from "../../../components/ui";

export default function CreatePostPrompt() {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-4">
        <img
          src="https://i.pravatar.cc/100"
          alt=""
          className="
            h-12
            w-12
            rounded-full
          "
        />

        <div className="flex-1">
          <p className="font-semibold">
            What's on your mind?
          </p>

          <p className="text-sm text-slate-500">
            Share your latest sports activity.
          </p>
        </div>
      </div>

      <Link to="/app/community/create-post">
        <Button
          className="mt-5 w-full"
        >
          Create Post
        </Button>
      </Link>
    </Card>
  );
}