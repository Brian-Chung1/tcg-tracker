"use client";

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { PricePoint } from "@/types/dashboard-data";
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const chartConfig = {
  price: {
    label: "Card Price",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

const cardPriceHistory = [
  { date: "2026-06-01", price: 18.5 },
  { date: "2026-06-02", price: 18.75 },
  { date: "2026-06-03", price: 19.0 },
  { date: "2026-06-04", price: 19.1 },
  { date: "2026-06-05", price: 19.5 },
  { date: "2026-06-06", price: 22.25 },
  { date: "2026-06-07", price: 24.8 },
  { date: "2026-06-08", price: 26.1 },
  { date: "2026-06-09", price: 25.6 },
  { date: "2026-06-10", price: 26.4 },
  { date: "2026-06-11", price: 27.15 },
  { date: "2026-06-12", price: 28.0 },
];

export default function PriceChart({ data }: { data: PricePoint[] }) {
  let [chartData, setChartData] = useState(cardPriceHistory);

  return (
    <div>
      <div className="flex">
        <h1 className="mb-6 text-lg font-medium px-4">Card Price History</h1>
      </div>
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <LineChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <YAxis tickLine={false} tickMargin={10} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#2563eb"
            strokeWidth={3}
            dot={false}
          />{" "}
        </LineChart>
      </ChartContainer>
    </div>
  );
}
