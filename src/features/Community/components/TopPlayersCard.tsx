import { Card } from "../../../components/ui";

import { topPlayers } from "../data/posts";

export default function TopPlayersCard() {
  return (
    <Card>
      <h3 className="text-lg font-bold">Top Players</h3>

      <div className="mt-4 space-y-4">
        {topPlayers.map((player, index) => (
          <div key={player.id} className="flex items-center gap-3">
            <span className="font-bold">#{index + 1}</span>

            <img
              src={player.avatar}
              alt={player.name}
              className="h-10 w-10 rounded-full"
            />

            <div>
              <p className="font-medium">{player.name}</p>

              <p className="text-sm text-slate-500">{player.points} pts</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
