import { defaultWatchlists } from "@/lib/mock-data";
import type { Watchlist } from "@/lib/types";

declare global {
  var __watchlists: Watchlist[] | undefined;
}

const ensureWatchlists = (): Watchlist[] => {
  if (!globalThis.__watchlists) {
    globalThis.__watchlists = defaultWatchlists;
  }
  return globalThis.__watchlists;
};

export const listWatchlists = () => ensureWatchlists();

export const addWatchlist = (watchlist: Watchlist) => {
  const current = ensureWatchlists();
  globalThis.__watchlists = [...current, watchlist];
  return watchlist;
};

export const getWatchlists = () => listWatchlists();

export const createWatchlist = (name: string, description?: string) =>
  addWatchlist({
    id: `wl-${Date.now()}`,
    name,
    description,
    assets: [],
  });

export const replaceWatchlist = (watchlistId: string, data: Partial<Watchlist>) => {
  const current = ensureWatchlists();
  globalThis.__watchlists = current.map((watchlist) =>
    watchlist.id === watchlistId ? { ...watchlist, ...data } : watchlist,
  );
  return globalThis.__watchlists.find((watchlist) => watchlist.id === watchlistId);
};

export const removeWatchlist = (watchlistId: string) => {
  const current = ensureWatchlists();
  globalThis.__watchlists = current.filter((watchlist) => watchlist.id !== watchlistId);
};

export const addAssetToWatchlist = (watchlistId: string, symbol: string, notes?: string) =>
  replaceWatchlist(watchlistId, {
    assets: [
      ...(ensureWatchlists().find((watchlist) => watchlist.id === watchlistId)?.assets ?? []),
      { symbol, notes, addedAt: new Date().toISOString() },
    ],
  });

export const removeAssetFromWatchlist = (watchlistId: string, symbol: string) => {
  const watchlist = ensureWatchlists().find((item) => item.id === watchlistId);
  if (!watchlist) {
    return undefined;
  }
  return replaceWatchlist(watchlistId, {
    assets: watchlist.assets.filter((asset) => asset.symbol !== symbol),
  });
};

export const renameWatchlist = (watchlistId: string, name: string, description?: string) =>
  replaceWatchlist(watchlistId, {
    name,
    description,
  });

export const deleteWatchlist = (watchlistId: string) => {
  const exists = ensureWatchlists().some((watchlist) => watchlist.id === watchlistId);
  if (!exists) {
    return false;
  }
  removeWatchlist(watchlistId);
  return true;
};
