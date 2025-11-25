import { Clock, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SearchHistoryProps {
  history: string[];
  onSelectUser: (username: string) => void;
  onClearHistory: () => void;
}

export const SearchHistory = ({ history, onSelectUser, onClearHistory }: SearchHistoryProps) => {
  if (history.length === 0) return null;

  return (
    <Card className="p-4 mb-6 animate-slide-up">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold">Recent Searches</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearHistory}
          className="h-6 text-xs"
        >
          Clear all
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {history.map((username, index) => (
          <Badge
            key={index}
            variant="secondary"
            className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={() => onSelectUser(username)}
          >
            {username}
          </Badge>
        ))}
      </div>
    </Card>
  );
};
