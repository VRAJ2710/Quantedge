import { NextRequest, NextResponse } from "next/server";

import {
  addAssetToWatchlist,
  createWatchlist,
  deleteWatchlist,
  getWatchlists,
  removeAssetFromWatchlist,
  renameWatchlist,
} from "@/lib/watchlist-db";

export async function GET() {
  return NextResponse.json(getWatchlists());
}

export async function POST(request: NextRequest) {
  const payload = await request.json();

  if (payload.action === "create") {
    if (!payload.name) {
      return NextResponse.json({ error: "name is required" }, { status: 400 });
    }
    return NextResponse.json(createWatchlist(payload.name, payload.description));
  }

  if (payload.action === "add-asset") {
    if (!payload.watchlistId || !payload.symbol) {
      return NextResponse.json({ error: "watchlistId and symbol are required" }, { status: 400 });
    }
    const updated = addAssetToWatchlist(payload.watchlistId, payload.symbol, payload.notes);
    if (!updated) {
      return NextResponse.json({ error: "watchlist not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  }

  if (payload.action === "remove-asset") {
    if (!payload.watchlistId || !payload.symbol) {
      return NextResponse.json({ error: "watchlistId and symbol are required" }, { status: 400 });
    }
    const updated = removeAssetFromWatchlist(payload.watchlistId, payload.symbol);
    if (!updated) {
      return NextResponse.json({ error: "watchlist not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  }

  return NextResponse.json({ error: "unsupported action" }, { status: 400 });
}

export async function PATCH(request: NextRequest) {
  const payload = await request.json();
  if (!payload.watchlistId || !payload.name) {
    return NextResponse.json({ error: "watchlistId and name are required" }, { status: 400 });
  }
  const updated = renameWatchlist(payload.watchlistId, payload.name, payload.description);
  if (!updated) {
    return NextResponse.json({ error: "watchlist not found" }, { status: 404 });
  }
  return NextResponse.json(updated);
}

export async function DELETE(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const watchlistId = searchParams.get("watchlistId");
  if (!watchlistId) {
    return NextResponse.json({ error: "watchlistId is required" }, { status: 400 });
  }
  const deleted = deleteWatchlist(watchlistId);
  if (!deleted) {
    return NextResponse.json({ error: "watchlist not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
