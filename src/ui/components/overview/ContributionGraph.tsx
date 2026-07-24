import React, { useState, useMemo } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import type { ContributionDay } from '../../../core/models/contribution';

interface PaddedDay extends ContributionDay {
  isPadding?: boolean;
  isFuture?: boolean;
}

export const ContributionGraph: React.FC = () => {
  const { contributions, totalContributions, selectedYear, setSelectedYear } = usePortfolio();
  const [hoveredDay, setHoveredDay] = useState<{ date: string; count: number } | null>(null);

  const todayStr = '2026-07-24'; // Current date: July 24, 2026

  // Memoize heavy grid & month calculations so hovering mouse tiles is 0ms lightning fast!
  const { weeks, monthHeaderMap } = useMemo(() => {
    const paddedDays: PaddedDay[] = [];

    if (contributions.length > 0) {
      const firstDateStr = contributions[0].date;
      const firstDateObj = new Date(`${firstDateStr}T00:00:00Z`);
      const startDayOfWeek = firstDateObj.getUTCDay(); // 0=Sun, 1=Mon, ..., 6=Sat

      for (let i = 0; i < startDayOfWeek; i++) {
        const padDate = new Date(firstDateObj);
        padDate.setUTCDate(padDate.getUTCDate() - (startDayOfWeek - i));
        paddedDays.push({
          date: padDate.toISOString().split('T')[0],
          count: 0,
          level: 0,
          isPadding: true
        });
      }

      contributions.forEach((day) => {
        const isFuture = selectedYear === '2026' && day.date > todayStr;
        paddedDays.push({
          ...day,
          isFuture
        });
      });
    }

    // Group into 53 weeks (columns of 7 days: Sun=0 to Sat=6)
    const weekGrid: PaddedDay[][] = [];
    let currentWeek: PaddedDay[] = [];

    paddedDays.forEach((day) => {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        weekGrid.push(currentWeek);
        currentWeek = [];
      }
    });
    if (currentWeek.length > 0) {
      weekGrid.push(currentWeek);
    }

    // Detect Month Header Column Positions
    const monthMap = new Map<number, string>();
    weekGrid.forEach((week, colIdx) => {
      const monthStartDay = week.find(
        (d) => !d.isPadding && (d.date.endsWith('-01') || d.date.endsWith('-02'))
      );
      if (monthStartDay) {
        const [year, month] = monthStartDay.date.split('-');
        const dateObj = new Date(parseInt(year, 10), parseInt(month, 10) - 1, 1);
        const monthName = dateObj.toLocaleDateString('en-US', { month: 'short' });
        monthMap.set(colIdx, monthName);
      }
    });

    return { weeks: weekGrid, monthHeaderMap: monthMap };
  }, [contributions, selectedYear]);

  const getLevelColor = (day: PaddedDay) => {
    if (day.isPadding || day.isFuture) {
      return 'bg-[#0d1117]/30 border border-transparent cursor-default opacity-30';
    }
    switch (day.level) {
      case 1:
        return 'bg-[#0e2a1f] border border-[#163b2c]/40 hover:border-[#3fb950]';
      case 2:
        return 'bg-[#163b2c] border border-[#1f6b4d]/40 hover:border-[#3fb950]';
      case 3:
        return 'bg-[#1f6b4d] border border-[#2ea44f]/50 hover:border-[#3fb950]';
      case 4:
        return 'bg-[#2ea44f] border border-[#3fb950]/60 hover:border-[#3fb950]';
      default:
        return 'bg-[#161b22] border border-[#21262d] hover:border-[#30363d]';
    }
  };

  return (
    <section className="gh-card space-y-4 p-5">
      {/* Header Info & Custom Green Year Dropdown */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#30363d] pb-4">
        <div>
          <h3 className="text-sm font-bold text-[#f0f6fc] flex items-center gap-2">
            <span>
              <strong className="text-[#3fb950] font-extrabold text-base">{totalContributions}</strong> contributions in {selectedYear}
            </span>
          </h3>
          <p className="text-xs text-[#8b949e] mt-0.5">
            {selectedYear === '2026' ? 'Current Year Activity (@AppeiYA)' : `Historical ${selectedYear} Activity (@AppeiYA)`}
          </p>
        </div>

        {/* Polished Green Dropdown Button */}
        <div className="relative inline-block">
          <div className="flex items-center gap-2.5 px-4 py-2 bg-[#0d1117] border border-[#3fb950]/50 hover:border-[#3fb950] rounded-xl shadow-md hover:shadow-[#3fb950]/15 transition-all text-xs font-bold text-[#f0f6fc] cursor-pointer group hover:bg-[#161b22]">
            <Calendar size={15} className="text-[#3fb950] flex-shrink-0" />
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-transparent text-xs font-bold text-[#f0f6fc] pr-7 py-0.5 cursor-pointer focus:outline-none appearance-none tracking-wide"
            >
              <option value="2026" className="bg-[#161b22] text-[#f0f6fc] py-2">
                2026 (Current)
              </option>
              <option value="2025" className="bg-[#161b22] text-[#f0f6fc] py-2">
                2025
              </option>
              <option value="2024" className="bg-[#161b22] text-[#f0f6fc] py-2">
                2024
              </option>
            </select>
            <ChevronDown size={14} className="text-[#3fb950] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform" />
          </div>
        </div>
      </div>

      {/* Heatmap Grid Container */}
      <div className="overflow-x-auto pb-2 scrollbar-none">
        <div className="min-w-[730px] max-w-full">
          {/* Month Headers Row */}
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 flex-shrink-0" />
            <div
              className="grid gap-[3px] flex-1 text-[10px] text-[#8b949e] font-mono h-4 relative"
              style={{ gridTemplateColumns: `repeat(${weeks.length || 53}, minmax(0, 1fr))` }}
            >
              {weeks.map((_, colIdx) => {
                const label = monthHeaderMap.get(colIdx);
                return (
                  <div key={colIdx} className="relative">
                    {label && (
                      <span className="absolute left-0 top-0 font-bold text-[#c9d1d9] whitespace-nowrap">
                        {label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Grid Area with 7-Row Aligned Day Labels */}
          <div className="flex items-start gap-2">
            <div className="grid grid-rows-7 gap-[3px] text-[9px] text-[#8b949e] font-mono w-7 flex-shrink-0 select-none">
              <span className="h-[10px] leading-[10px]" />
              <span className="h-[10px] leading-[10px]">Mon</span>
              <span className="h-[10px] leading-[10px]" />
              <span className="h-[10px] leading-[10px]">Wed</span>
              <span className="h-[10px] leading-[10px]" />
              <span className="h-[10px] leading-[10px]">Fri</span>
              <span className="h-[10px] leading-[10px]" />
            </div>

            <div
              className="grid gap-[3px] flex-1"
              style={{ gridTemplateColumns: `repeat(${weeks.length || 53}, minmax(0, 1fr))` }}
            >
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                  {week.map((day, dIdx) => (
                    <div
                      key={`${wIdx}-${dIdx}`}
                      onMouseEnter={() => {
                        if (!day.isPadding && !day.isFuture) {
                          setHoveredDay({ date: day.date, count: day.count });
                        }
                      }}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`w-full h-[10px] rounded-[2px] transition-colors ${getLevelColor(
                        day
                      )}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend & Hover Info Footer */}
      <div className="flex items-center justify-between text-[11px] text-[#8b949e] pt-3 border-t border-[#30363d]">
        <div className="h-5 flex items-center">
          {hoveredDay ? (
            <span className="text-[#c9d1d9]">
              <strong className="text-[#3fb950] font-bold">{hoveredDay.count}</strong> contributions on {hoveredDay.date}
            </span>
          ) : (
            <span className="text-[#8b949e]">Hover over tiles for daily commit count</span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <div className="w-[10px] h-[10px] rounded-[2px] bg-[#161b22] border border-[#21262d]" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-[#0e2a1f]" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-[#163b2c]" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-[#1f6b4d]" />
          <div className="w-[10px] h-[10px] rounded-[2px] bg-[#2ea44f]" />
          <span>More</span>
        </div>
      </div>
    </section>
  );
};
