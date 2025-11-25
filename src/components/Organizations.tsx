import { Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";

interface Organization {
  id: number;
  login: string;
  avatar_url: string;
  description: string;
}

interface OrganizationsProps {
  username: string;
}

export const Organizations = ({ username }: OrganizationsProps) => {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrgs = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${username}/orgs`);
        if (response.ok) {
          const data = await response.json();
          setOrgs(data);
        }
      } catch (error) {
        console.error("Failed to fetch organizations", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrgs();
  }, [username]);

  if (loading || orgs.length === 0) return null;

  return (
    <Card className="p-6 animate-slide-up">
      <div className="flex items-center gap-2 mb-4">
        <Building2 className="h-5 w-5 text-primary" />
        <h3 className="text-xl font-bold">Organizations</h3>
        <Badge variant="secondary">{orgs.length}</Badge>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {orgs.map((org) => (
          <a
            key={org.id}
            href={`https://github.com/${org.login}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary transition-colors group"
          >
            <img
              src={org.avatar_url}
              alt={org.login}
              className="w-12 h-12 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {org.login}
              </p>
              {org.description && (
                <p className="text-sm text-muted-foreground truncate">
                  {org.description}
                </p>
              )}
            </div>
          </a>
        ))}
      </div>
    </Card>
  );
};
