import { Link } from "react-router";

import { Card } from "../../../components/ui";
import { Button } from "../../../components/ui";

export default function WhatsHappeningCard() {
  return (
    <Card>
      <h3 className="text-xl font-bold">What's happening?</h3>

      <p className="mt-2 text-slate-500">
        Share your latest sports activity with the ArenaHub community.
      </p>
      <Link to="/create-post">
        <Button className="mt-6 w-full">Create Post</Button>
      </Link>
    </Card>
  );
}
