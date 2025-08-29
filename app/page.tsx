"use client";

import { useEffect, useRef, useState } from "react";
import Countdown from "./components/Countdown";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Progress } from "./components/ui/progress";
import { Separator } from "./components/ui/separator";

function parseDate(str: string | undefined | null) {
  if (!str) return null;
  const d = new Date(str);
  return isNaN(d.getTime()) ? null : d;
}

export default function Home() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const envStart = parseDate(process.env.NEXT_PUBLIC_MAINTENANCE_START);
  const envEnd = parseDate(process.env.NEXT_PUBLIC_MAINTENANCE_END);
  // Capture initial mount time for fallback window so it doesn't drift.
  const initialFallbackStartRef = useRef<Date | null>(null);
  if (!initialFallbackStartRef.current) {
    initialFallbackStartRef.current = new Date();
  }
  const fallbackStart = initialFallbackStartRef.current;
  const fallbackEnd = new Date(fallbackStart.getTime() + 2 * 60 * 60 * 1000);
  const useEnv = !!(envStart && envEnd);
  const start = useEnv ? envStart! : fallbackStart;
  const end = useEnv ? envEnd! : fallbackEnd;

  const inWindow = start && end && now >= start && now <= end;
  const finished = end && now > end;

  // progress percentage
  let progress = 0;
  if (start && end) {
    const total = end.getTime() - start.getTime();
    const elapsed = Math.min(
      Math.max(now.getTime() - start.getTime(), 0),
      total
    );
    progress = total > 0 ? (elapsed / total) * 100 : 0;
  }
  const displayProgress =
    inWindow && !finished && progress < 0.1
      ? Math.max(progress, 0.1)
      : progress; // 避免显示 0.0% 误以为卡住

  return (
    <div className="min-h-screen maintenance-gradient flex items-center justify-center p-4 md:p-8 fade-in">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex items-start justify-between flex-wrap gap-2">
            <div>
              <CardTitle className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))]">
                  {/* gear icon */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6c.26 0 .51-.05.74-.14A1.65 1.65 0 0 0 10.49 3.1L10.5 3a2 2 0 0 1 4 0l.01.09c.04.66.42 1.24 1 1.51.23.09.48.14.74.14.69 0 1.36-.28 1.82-.74l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c0 .26.05.51.14.74.27.58.85.96 1.51 1H21a2 2 0 0 1 0 4h-.09c-.66.04-1.24.42-1.51 1Z" />
                  </svg>
                </span>
                <span className={finished ? undefined : "shimmer-text"}>
                  {finished ? "维护已完成" : "系统维护公告"}
                </span>
              </CardTitle>
              <CardDescription>
                {finished
                  ? "The system has finished maintenance and is coming back online."
                  : useEnv
                  ? "我们正在进行计划内维护以提升系统稳定性与性能。"
                  : "已自动进入临时维护窗口（当前时间起两小时）以进行优化。"}
              </CardDescription>
            </div>
            <Badge
              variant={finished ? "outline" : inWindow ? "default" : "outline"}
            >
              {finished ? "DONE" : inWindow ? "IN PROGRESS" : "SCHEDULED"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {!finished && (
            <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
              维护期间服务暂时不可用，完成后会自动恢复访问。感谢您的理解与支持。
            </p>
          )}
          {start && end ? (
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-[hsl(var(--muted-foreground))] mb-1">
                    开始时间
                  </span>
                  <span className="font-medium">
                    {start.toLocaleString("zh-CN", { hour12: false })}
                  </span>
                </div>
                <div>
                  <span className="block text-[hsl(var(--muted-foreground))] mb-1">
                    结束时间
                  </span>
                  <span className="font-medium">
                    {end.toLocaleString("zh-CN", { hour12: false })}
                  </span>
                </div>
              </div>
              {!useEnv ? (
                <p className="text-[10px] uppercase tracking-wide text-[hsl(var(--muted-foreground))]">
                  默认窗口 (当前时间 + 2h)
                </p>
              ) : null}
              {inWindow && (
                <div className="space-y-2 progress-striped">
                  <Progress value={progress} />
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-wide text-[hsl(var(--muted-foreground))]">
                    <span>进度 {displayProgress.toFixed(1)}%</span>
                    <Countdown end={end} now={now} />
                  </div>
                </div>
              )}
              {!inWindow && !finished && <Countdown end={end} now={now} />}
            </div>
          ) : (
            <p className="text-destructive text-sm">
              未设置维护时间，请配置 NEXT_PUBLIC_MAINTENANCE_START /
              NEXT_PUBLIC_MAINTENANCE_END。
            </p>
          )}
          {finished && (
            <p className="text-sm font-medium text-green-600 dark:text-green-400">
              系统已恢复，感谢您的耐心等待。
            </p>
          )}
          <Separator className="my-2" />
          <div className="text-[10px] text-[hsl(var(--muted-foreground))] flex flex-wrap gap-x-2">
            <span>© {new Date().getFullYear()} Maintenance Page</span>
            <span>·</span>
            <span>
              Status:{" "}
              {finished ? "Completed" : inWindow ? "In Progress" : "Scheduled"}
            </span>
          </div>
        </CardContent>
        <CardFooter />
      </Card>
    </div>
  );
}
