import type { TechnologyGroup } from "@/data/projects";

interface TechnologyGroupsProps {
  groups: TechnologyGroup[];
}

export function TechnologyGroups({ groups }: TechnologyGroupsProps) {
  if (groups.length === 0) return null;

  return (
    <div className="space-y-4">
      {groups.map((group) => (
        <div key={group.category}>
          <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
            {group.category}
          </h4>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-white/60 border border-white/5 hover:bg-white/10 hover:text-white/80 transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
