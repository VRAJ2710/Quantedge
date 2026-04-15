"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getMockWatchlists } from "@/lib/mock-data";
import type {
  CommitteeMessage,
  IndicatorKey,
  Timeframe,
  User,
  Watchlist,
} from "@/lib/types";

type RightRailView = "committee" | "news" | "alerts" | "notes";

interface UserState {
  currentUser: User | null;
  isAuthenticated: boolean;
  setCurrentUser: (user: User | null) => void;
  login: (user: User) => void;
  logout: () => void;
}

interface WatchlistState {
  watchlists: Watchlist[];
  selectedWatchlistId: string | null;
  setSelectedWatchlistId: (id: string) => void;
  createWatchlist: (name: string, description?: string) => void;
  addWatchlist: (name: string, description?: string) => void;
  updateWatchlist: (id: string, updates: Partial<Watchlist>) => void;
  deleteWatchlist: (id: string) => void;
  addAsset: (watchlistId: string, symbol: string, notes?: string) => void;
  removeAsset: (watchlistId: string, symbol: string) => void;
  updateAssetNotes: (watchlistId: string, symbol: string, notes: string) => void;
}

interface UIState {
  selectedSymbol: string;
  rightRailView: RightRailView;
  isSidebarOpen: boolean;
  activeAlerts: Array<{
    id: string;
    symbol: string;
    alertType: "price" | "volume" | "indicator";
    condition: string;
  }>;
  notesBySymbol: Record<string, string>;
  committeeMessages: CommitteeMessage[];
  setSelectedSymbol: (symbol: string) => void;
  setRightRailView: (view: RightRailView) => void;
  setSidebarOpen: (isOpen: boolean) => void;
  setNote: (symbol: string, note: string) => void;
  addCommitteeMessage: (message: CommitteeMessage) => void;
  toggleSidebar: () => void;
  addAlert: (alert: {
    id: string;
    symbol: string;
    alertType: "price" | "volume" | "indicator";
    condition: string;
  }) => void;
}

interface FiltersState {
  timeframe: Timeframe;
  indicators: IndicatorKey[];
  newsSourceTiers: string[];
  setTimeframe: (timeframe: Timeframe) => void;
  toggleIndicator: (indicator: IndicatorKey) => void;
  toggleSourceTier: (source: string) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      currentUser: {
        id: "user-1",
        email: "trader@quantedge.local",
        displayName: "Terminal Trader",
        tier: "pro",
      },
      isAuthenticated: true,
      setCurrentUser: (user) =>
        set(() => ({ currentUser: user, isAuthenticated: Boolean(user) })),
      login: (user) => set(() => ({ currentUser: user, isAuthenticated: true })),
      logout: () => set(() => ({ currentUser: null, isAuthenticated: false })),
    }),
    {
      name: "quantedge-user",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set) => ({
      watchlists: getMockWatchlists(),
      selectedWatchlistId: "wl-1",
      setSelectedWatchlistId: (id) => set(() => ({ selectedWatchlistId: id })),
      createWatchlist: (name, description) =>
        set((state) => ({
          watchlists: [
            ...state.watchlists,
            {
              id: `wl-${Date.now()}`,
              name,
              description,
              assets: [],
            },
          ],
        })),
      addWatchlist: (name, description) =>
        set((state) => ({
          watchlists: [
            ...state.watchlists,
            {
              id: `wl-${Date.now()}`,
              name,
              description,
              assets: [],
            },
          ],
        })),
      updateWatchlist: (id, updates) =>
        set((state) => ({
          watchlists: state.watchlists.map((watchlist) =>
            watchlist.id === id ? { ...watchlist, ...updates } : watchlist,
          ),
        })),
      deleteWatchlist: (id) =>
        set((state) => {
          const nextWatchlists = state.watchlists.filter((watchlist) => watchlist.id !== id);
          const selectedWatchlistId =
            state.selectedWatchlistId === id ? nextWatchlists[0]?.id ?? null : state.selectedWatchlistId;
          return {
            watchlists: nextWatchlists,
            selectedWatchlistId,
          };
        }),
      addAsset: (watchlistId, symbol, notes) =>
        set((state) => ({
          watchlists: state.watchlists.map((watchlist) =>
            watchlist.id === watchlistId
              ? {
                  ...watchlist,
                  assets: watchlist.assets.some((asset) => asset.symbol === symbol)
                    ? watchlist.assets
                    : [
                        ...watchlist.assets,
                        {
                          symbol,
                          notes,
                          addedAt: new Date().toISOString(),
                        },
                      ],
                }
              : watchlist,
          ),
        })),
      removeAsset: (watchlistId, symbol) =>
        set((state) => ({
          watchlists: state.watchlists.map((watchlist) =>
            watchlist.id === watchlistId
              ? {
                  ...watchlist,
                  assets: watchlist.assets.filter((asset) => asset.symbol !== symbol),
                }
              : watchlist,
          ),
        })),
      updateAssetNotes: (watchlistId, symbol, notes) =>
        set((state) => ({
          watchlists: state.watchlists.map((watchlist) =>
            watchlist.id === watchlistId
              ? {
                  ...watchlist,
                  assets: watchlist.assets.map((asset) =>
                    asset.symbol === symbol ? { ...asset, notes } : asset,
                  ),
                }
              : watchlist,
          ),
        })),
    }),
    {
      name: "quantedge-watchlists",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      selectedSymbol: "SPY",
      rightRailView: "news",
      isSidebarOpen: true,
      activeAlerts: [],
      notesBySymbol: {},
      committeeMessages: [],
      setSelectedSymbol: (symbol) => set(() => ({ selectedSymbol: symbol })),
      setRightRailView: (view) => set(() => ({ rightRailView: view })),
      setSidebarOpen: (isOpen) => set(() => ({ isSidebarOpen: isOpen })),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setNote: (symbol, note) =>
        set((state) => ({
          notesBySymbol: {
            ...state.notesBySymbol,
            [symbol]: note,
          },
        })),
      addCommitteeMessage: (message) =>
        set((state) => ({ committeeMessages: [...state.committeeMessages, message] })),
      addAlert: (alert) =>
        set((state) => ({ activeAlerts: [alert, ...state.activeAlerts].slice(0, 20) })),
    }),
    {
      name: "quantedge-ui",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useFiltersStore = create<FiltersState>()(
  persist(
    (set, get) => ({
      timeframe: "1d",
      indicators: ["rsi", "macd", "bollinger"],
      newsSourceTiers: ["Bloomberg", "Reuters", "CNBC", "TradingView"],
      setTimeframe: (timeframe) => set(() => ({ timeframe })),
      toggleIndicator: (indicator) => {
        const { indicators } = get();
        const nextIndicators = indicators.includes(indicator)
          ? indicators.filter((key) => key !== indicator)
          : [...indicators, indicator];
        set(() => ({ indicators: nextIndicators }));
      },
      toggleSourceTier: (source) => {
        const { newsSourceTiers } = get();
        const nextTiers = newsSourceTiers.includes(source)
          ? newsSourceTiers.filter((tier) => tier !== source)
          : [...newsSourceTiers, source];
        set(() => ({ newsSourceTiers: nextTiers }));
      },
    }),
    {
      name: "quantedge-filters",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

// Compatibility aliases for files that imported different names.
export const useUiStore = useUIStore;
