import { useState, useEffect, useMemo } from "react";
import { Github } from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { ProfileCard } from "@/components/ProfileCard";
import { RepositoryList } from "@/components/RepositoryList";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ContributionGraph } from "@/components/ContributionGraph";
import { LanguageStats } from "@/components/LanguageStats";
import { SearchHistory } from "@/components/SearchHistory";
import { CompareProfiles } from "@/components/CompareProfiles";
import { Organizations } from "@/components/Organizations";
import { RepoFilters } from "@/components/RepoFilters";
import { FollowersFollowing } from "@/components/FollowersFollowing";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState<any>(null);
  const [repos, setRepos] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [sortBy, setSortBy] = useState("stars");
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  // Load search history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("github-search-history");
    if (saved) {
      setSearchHistory(JSON.parse(saved));
    }
  }, []);

  // Save to search history
  const addToHistory = (user: string) => {
    const newHistory = [user, ...searchHistory.filter(u => u !== user)].slice(0, 5);
    setSearchHistory(newHistory);
    localStorage.setItem("github-search-history", JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem("github-search-history");
  };

  const searchUser = async () => {
    if (!username.trim()) return;

    setIsLoading(true);
    setUserData(null);
    setRepos([]);

    try {
      const userResponse = await fetch(`https://api.github.com/users/${username.trim()}`);
      
      if (!userResponse.ok) {
        throw new Error("User not found");
      }

      const user = await userResponse.json();
      setUserData(user);
      addToHistory(username.trim());

      const reposResponse = await fetch(
        `https://api.github.com/users/${username.trim()}/repos?sort=stars&per_page=100`
      );
      
      if (reposResponse.ok) {
        const repositories = await reposResponse.json();
        setRepos(repositories);
      }

      toast({
        title: "Profile found!",
        description: `Successfully loaded ${user.name || user.login}'s profile`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "User not found. Please check the username and try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Get unique languages from repos
  const uniqueLanguages = useMemo(() => {
    const langs = repos
      .map(repo => repo.language)
      .filter(Boolean)
      .filter((lang, index, self) => self.indexOf(lang) === index);
    return langs;
  }, [repos]);

  // Filter and sort repositories
  const filteredRepos = useMemo(() => {
    let filtered = [...repos];

    // Filter by language
    if (selectedLanguage !== "all") {
      filtered = filtered.filter(repo => repo.language === selectedLanguage);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(repo =>
        repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (repo.description && repo.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort repositories
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "stars":
          return b.stargazers_count - a.stargazers_count;
        case "updated":
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        case "name":
          return a.name.localeCompare(b.name);
        case "forks":
          return b.forks_count - a.forks_count;
        default:
          return 0;
      }
    });

    return filtered;
  }, [repos, selectedLanguage, sortBy, searchTerm]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4 relative">
            <Github className="h-12 w-12 text-primary" />
            <h1 className="text-5xl font-bold text-gradient">GitHub Profile Finder</h1>
            <div className="absolute right-0 top-0">
              <ThemeToggle />
            </div>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover and explore GitHub profiles with ease. Search for any developer and view their
            repositories, stats, and contributions.
          </p>
        </header>

        <SearchBar
          value={username}
          onChange={setUsername}
          onSearch={searchUser}
          isLoading={isLoading}
        />

        <SearchHistory
          history={searchHistory}
          onSelectUser={(user) => {
            setUsername(user);
            searchUser();
          }}
          onClearHistory={clearHistory}
        />

        {userData && (
          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="repositories">Repositories</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="community">Community</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <CompareProfiles currentUser={userData} />
                <ProfileCard user={userData} />
                <div className="grid md:grid-cols-2 gap-6">
                  <LanguageStats repos={repos} />
                  <Organizations username={userData.login} />
                </div>
              </TabsContent>

              <TabsContent value="repositories" className="space-y-6">
                <RepoFilters
                  languages={uniqueLanguages}
                  selectedLanguage={selectedLanguage}
                  onLanguageChange={setSelectedLanguage}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />
                <RepositoryList repos={filteredRepos} />
              </TabsContent>

              <TabsContent value="activity" className="space-y-6">
                <ContributionGraph username={userData.login} />
              </TabsContent>

              <TabsContent value="community" className="space-y-6">
                <FollowersFollowing
                  username={userData.login}
                  followersCount={userData.followers}
                  followingCount={userData.following}
                />
              </TabsContent>
            </Tabs>
          </div>
        )}

        {!userData && !isLoading && (
          <div className="text-center py-20 animate-slide-up">
            <Github className="h-24 w-24 text-muted-foreground/30 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-foreground/60 mb-2">
              Ready to explore?
            </h2>
            <p className="text-muted-foreground">
              Enter a GitHub username above to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
