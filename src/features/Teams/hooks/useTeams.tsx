import { useEffect, useState } from "react";
import { type Team } from "../../../types/Team";

const roles = [
  "CEO & Founder",
  "CTO",
  "UI/UX Designer",
  "Frontend Engineer",
  "Backend Engineer",
  "Marketing Manager",
  "Product Manager",
  "Community Manager",
];

export function useTeams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=12")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.results.map(
          (user: any, index: number) => ({
            id: user.login.uuid,
            image: user.picture.large,
            name: `${user.name.first} ${user.name.last}`,
            role: roles[index % roles.length],
            email: user.email,
          })
        );

        setTeams(mapped);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return {
    teams,
    loading,
  };
}