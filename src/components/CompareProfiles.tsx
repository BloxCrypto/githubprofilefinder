import { GitCompare, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { ProfileCard } from "./ProfileCard";
import { useToast } from "@/hooks/use-toast";

interface CompareProfilesProps {
  currentUser: any;
}

export const CompareProfiles = ({ currentUser }: CompareProfilesProps) => {
  const [compareUsername, setCompareUsername] = useState("");
  const [compareUser, setCompareUser] = useState<any>(null);
  const [isComparing, setIsComparing] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleCompare = async () => {
    if (!compareUsername.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`https://api.github.com/users/${compareUsername.trim()}`);
      
      if (!response.ok) {
        throw new Error("User not found");
      }

      const user = await response.json();
      setCompareUser(user);
      setIsComparing(true);
    } catch (error) {
      toast({
        title: "Error",
        description: "User not found. Please check the username and try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const clearComparison = () => {
    setIsComparing(false);
    setCompareUser(null);
    setCompareUsername("");
  };

  if (!isComparing) {
    return (
      <Card className="p-6 mb-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-4">
          <GitCompare className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-bold">Compare Profiles</h3>
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Enter username to compare..."
            value={compareUsername}
            onChange={(e) => setCompareUsername(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleCompare()}
          />
          <Button onClick={handleCompare} disabled={loading || !compareUsername.trim()}>
            {loading ? "Loading..." : "Compare"}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="mb-6 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <GitCompare className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-bold">Profile Comparison</h3>
        </div>
        <Button variant="outline" size="sm" onClick={clearComparison}>
          <X className="h-4 w-4 mr-2" />
          Clear Comparison
        </Button>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <ProfileCard user={currentUser} />
          <div className="mt-4 p-4 bg-card border border-border rounded-lg">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">{currentUser.public_repos}</p>
                <p className="text-sm text-muted-foreground">Repositories</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">{currentUser.followers}</p>
                <p className="text-sm text-muted-foreground">Followers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">{currentUser.following}</p>
                <p className="text-sm text-muted-foreground">Following</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <ProfileCard user={compareUser} />
          <div className="mt-4 p-4 bg-card border border-border rounded-lg">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">{compareUser.public_repos}</p>
                <p className="text-sm text-muted-foreground">Repositories</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">{compareUser.followers}</p>
                <p className="text-sm text-muted-foreground">Followers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">{compareUser.following}</p>
                <p className="text-sm text-muted-foreground">Following</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
