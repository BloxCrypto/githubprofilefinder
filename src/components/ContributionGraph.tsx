import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionGraphProps {
  username: string;
}

export const ContributionGraph = ({ username }: ContributionGraphProps) => {
  // Generate mock contribution data for the last 52 weeks
  const generateMockData = (): ContributionDay[] => {
    const data: ContributionDay[] = [];
    const today = new Date();
    
    for (let i = 364; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const count = Math.floor(Math.random() * 15);
      const level = count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 10 ? 3 : 4;
      
      data.push({
        date: date.toISOString().split('T')[0],
        count,
        level
      });
    }
    return data;
  };

  const contributions = generateMockData();
  const weeks = [];
  
  for (let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7));
  }

  const getLevelColor = (level: number) => {
    const colors = [
      'bg-muted',
      'bg-primary/30',
      'bg-primary/50',
      'bg-primary/70',
      'bg-primary'
    ];
    return colors[level];
  };

  return (
    <Card className="p-6 animate-slide-up">
      <h3 className="text-xl font-bold mb-4">Contribution Activity</h3>
      <div className="overflow-x-auto">
        <TooltipProvider>
          <div className="flex gap-1">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.map((day, dayIndex) => (
                  <Tooltip key={dayIndex}>
                    <TooltipTrigger asChild>
                      <div
                        className={`w-3 h-3 rounded-sm ${getLevelColor(day.level)} transition-colors cursor-pointer hover:ring-2 hover:ring-primary`}
                      />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-sm">
                        {day.count} contributions on {day.date}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            ))}
          </div>
        </TooltipProvider>
      </div>
      <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
        <span>Less</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((level) => (
            <div key={level} className={`w-3 h-3 rounded-sm ${getLevelColor(level)}`} />
          ))}
        </div>
        <span>More</span>
      </div>
    </Card>
  );
};
