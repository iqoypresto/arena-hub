import { type Team } from "../../types/Team";
import Card from "../ui/Card";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

interface Props {
  team: Team;
}

export default function TeamCard({
  team,
}: Props) {
  return (
    <Card className="p-0">
      <div className="overflow-hidden">
        <img
          src={team.image}
          alt={team.name}
          className="
            h-80
            w-full
            object-cover
            transition
            duration-700
            group-hover:scale-110
          "
        />
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold">
          {team.name}
        </h3>

        <p className="mt-1 text-lime-500">
          {team.role}
        </p>

        <div className="mt-5 flex gap-4 text-slate-400">
          <FaLinkedin
            className="
              cursor-pointer
              transition
              hover:text-lime-500
            "
          />

          <FaGithub
            className="
              cursor-pointer
              transition
              hover:text-lime-500
            "
          />
        </div>
      </div>
    </Card>
  );
}