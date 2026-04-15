"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  CandlestickSeries,
  ColorType,
  createChart,
  HistogramSeries,
  LineSeries,
  type IChartApi,
  type UTCTimestamp,
} from "lightweight-charts";
import { useMarketHistorical } from "@/lib/hooks";
import { useFiltersStore } from "@/lib/store";
import { calculateBollingerBands, calculateRsiSeries, cn } from "@/lib/utils";

type TradingViewChartProps = {
  symbol: string;
  className?: string;
};

export function TradingViewChart({ symbol, className }: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const { timeframe, indicators } = useFiltersStore();
  const { data, isLoading } = useMarketHistorical(symbol, timeframe);

  const candleData = useMemo(() => {
    if (!data) {
      return [];
    }

    return data.map((bar) => ({
      time: bar.timestamp as UTCTimestamp,
      open: bar.open,
      high: bar.high,
      low: bar.low,
      close: bar.close,
    }));
  }, [data]);

  const volumeData = useMemo(() => {
    if (!data) {
      return [];
    }

    return data.map((bar) => ({
      time: bar.timestamp as UTCTimestamp,
      value: bar.volume,
      color: bar.close >= bar.open ? "#00D084" : "#FF4444",
    }));
  }, [data]);

  useEffect(() => {
    if (!containerRef.current || !data || data.length === 0) {
      return;
    }

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "#1A1E2E" },
        textColor: "#A0A0A0",
      },
      width: containerRef.current.clientWidth,
      height: 420,
      grid: {
        vertLines: { color: "#2F3A4D" },
        horzLines: { color: "#2F3A4D" },
      },
      rightPriceScale: {
        borderColor: "#2F3A4D",
      },
      timeScale: {
        borderColor: "#2F3A4D",
      },
      crosshair: {
        vertLine: { color: "#5A6A7A" },
        horzLine: { color: "#5A6A7A" },
      },
    });

    chartRef.current = chart;

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#00D084",
      downColor: "#FF4444",
      borderVisible: false,
      wickUpColor: "#00D084",
      wickDownColor: "#FF4444",
    });
    candleSeries.setData(candleData);

    const volumeSeries = chart.addSeries(HistogramSeries, {
      priceFormat: { type: "volume" },
      priceScaleId: "",
    });
    volumeSeries.setData(volumeData);

    if (indicators.includes("bollinger")) {
      const bands = calculateBollingerBands(data, 20);
      const upperSeries = chart.addSeries(LineSeries, {
        color: "#00A8E8",
        lineWidth: 1,
      });
      const lowerSeries = chart.addSeries(LineSeries, {
        color: "#FFA500",
        lineWidth: 1,
      });

      upperSeries.setData(
        bands.map((point) => ({
          time: point.time as UTCTimestamp,
          value: point.upper,
        })),
      );
      lowerSeries.setData(
        bands.map((point) => ({
          time: point.time as UTCTimestamp,
          value: point.lower,
        })),
      );
    }

    if (indicators.includes("rsi")) {
      const rsiSeries = chart.addSeries(LineSeries, {
        color: "#c084fc",
        lineWidth: 1,
      });
      const rsi = calculateRsiSeries(data, 14);
      rsiSeries.setData(
        rsi.map((point) => ({
          time: point.timestamp as UTCTimestamp,
          value: point.value,
        })),
      );
    }

    const resizeObserver = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      chart.applyOptions({ width });
    });
    resizeObserver.observe(containerRef.current);

    chart.timeScale().fitContent();

    return () => {
      resizeObserver.disconnect();
      chart.remove();
      chartRef.current = null;
    };
  }, [candleData, data, indicators, volumeData]);

  return (
    <div className={cn("terminal-card rounded-lg p-3", className)}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-text-primary">Price Chart · {symbol}</h2>
        <p className="text-xs text-text-secondary">{timeframe}</p>
      </div>
      {isLoading ? (
        <div className="h-[420px] animate-pulse rounded-md bg-secondary-bg/80" />
      ) : (
        <div ref={containerRef} className="h-[420px] w-full" aria-label={`${symbol} chart`} />
      )}
    </div>
  );
}
