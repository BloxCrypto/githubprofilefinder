import { Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

interface GitHubUser {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
}

interface FollowersFollowingProps {
  username: string;
  followersCount: number;
  followingCount: number;
}

export const FollowersFollowing = ({ username, followersCount, followingCount }: FollowersFollowingProps) => {
  const [followers, setFollowers] = useState<GitHubUser[]>([]);
  const [following, setFollowing] = useState<GitHubUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [followersRes, followingRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}/followers?per_page=10`),
          fetch(`https://api.github.com/users/${username}/following?per_page=10`)
        ]);

        if (followersRes.ok) {
          const followersData = await followersRes.json();
          setFollowers(followersData);
        }

        if (followingRes.ok) {
          const followingData = await followingRes.json();
          setFollowing(followingData);
        }
      } catch (error) {
        console.error("Failed to fetch followers/following", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [username]);

  const UserList = ({ users }: { users: GitHubUser[] }) => (
    <ScrollArea className="h-[300px]">
      <div className="space-y-3 pr-4">
        {users.map((user) => (
          <a
            key={user.id}
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary transition-colors group"
          >
            <img
              src={user.avatar_url}
              alt={user.login}
              className="w-10 h-10 rounded-full"
            />
            <span className="font-medium group-hover:text-primary transition-colors">
              {user.login}
            </span>
          </a>
        ))}
      </div>
    </ScrollArea>
  );

  if (loading) return null;

  return (
    <Card className="p-6 animate-slide-up">
      <div className="flex items-center gap-2 mb-4">
        <Users className="h-5 w-5 text-primary" />
        <h3 className="text-xl font-bold">Community</h3>
      </div>
      
      <Tabs defaultValue="followers" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="followers">
            Followers <Badge variant="secondary" className="ml-2">{followersCount}</Badge>
          </TabsTrigger>
          <TabsTrigger value="following">
            Following <Badge variant="secondary" className="ml-2">{followingCount}</Badge>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="followers" className="mt-4">
          {followers.length > 0 ? (
            <UserList users={followers} />
          ) : (
            <p className="text-muted-foreground text-center py-8">No followers yet</p>
          )}
        </TabsContent>
        
        <TabsContent value="following" className="mt-4">
          {following.length > 0 ? (
            <UserList users={following} />
          ) : (
            <p className="text-muted-foreground text-center py-8">Not following anyone</p>
          )}
        </TabsContent>
      </Tabs>
    </Card>
  );
};
