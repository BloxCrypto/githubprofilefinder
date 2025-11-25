import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface LanguageStatsProps {
  repos: any[];
}

export const LanguageStats = ({ repos }: LanguageStatsProps) => {
  const languageCount: { [key: string]: number } = {};
  
  repos.forEach(repo => {
    if (repo.language) {
      languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
    }
  });

  const sortedLanguages = Object.entries(languageCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const total = Object.values(languageCount).reduce((a, b) => a + b, 0);

  const getLanguageColor = (language: string) => {
    const colors: { [key: string]: string } = {
      JavaScript: 'hsl(var(--chart-1))',
      TypeScript: 'hsl(var(--chart-2))',
      Python: 'hsl(var(--chart-3))',
      Java: 'hsl(var(--chart-4))',
      Go: 'hsl(var(--chart-5))',
      Rust: 'hsl(var(--accent))',
      Ruby: 'hsl(var(--destructive))',
    };
    return colors[language] || 'hsl(var(--primary))';
  };

  if (sortedLanguages.length === 0) {
    return null;
  }

  return (
    <Card className="p-6 animate-slide-up">
      <h3 className="text-xl font-bold mb-4">Top Languages</h3>
      <div className="space-y-4">
        {sortedLanguages.map(([language, count]) => {
          const percentage = ((count / total) * 100).toFixed(1);
          return (
            <div key={language} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: getLanguageColor(language) }}
                  />
                  <span className="font-medium">{language}</span>
                </div>
                <span className="text-muted-foreground">{percentage}%</span>
              </div>
              <Progress value={Number(percentage)} className="h-2" />
            </div>
          );
        })}
      </div>
    </Card>
  );
};
