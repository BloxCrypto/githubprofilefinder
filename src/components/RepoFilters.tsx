import { Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface RepoFiltersProps {
  languages: string[];
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export const RepoFilters = ({
  languages,
  selectedLanguage,
  onLanguageChange,
  sortBy,
  onSortChange,
  searchTerm,
  onSearchChange,
}: RepoFiltersProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-3 mb-4 animate-slide-up">
      <div className="flex items-center gap-2 flex-1">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search repositories..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1"
        />
      </div>
      
      <Select value={selectedLanguage} onValueChange={onLanguageChange}>
        <SelectTrigger className="w-full md:w-[200px]">
          <SelectValue placeholder="All languages" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All languages</SelectItem>
          {languages.map((lang) => (
            <SelectItem key={lang} value={lang}>
              {lang}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={sortBy} onValueChange={onSortChange}>
        <SelectTrigger className="w-full md:w-[200px]">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="stars">Most stars</SelectItem>
          <SelectItem value="updated">Recently updated</SelectItem>
          <SelectItem value="name">Name</SelectItem>
          <SelectItem value="forks">Most forks</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
