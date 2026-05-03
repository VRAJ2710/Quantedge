#!/usr/bin/env bash
set -euo pipefail

# QuantEdge install script
# Usage: curl -fsSL <url>/install.sh | bash
#    or: bash install.sh

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
BOLD='\033[1m'
RESET='\033[0m'

info()    { echo -e "${CYAN}${BOLD}[quantedge]${RESET} $*"; }
success() { echo -e "${GREEN}${BOLD}[quantedge]${RESET} $*"; }
warn()    { echo -e "${YELLOW}${BOLD}[quantedge]${RESET} $*"; }
error()   { echo -e "${RED}${BOLD}[quantedge]${RESET} $*" >&2; exit 1; }

# ── Prerequisites ─────────────────────────────────────────────────────────────

check_node() {
  if ! command -v node &>/dev/null; then
    error "Node.js is not installed. Install it from https://nodejs.org (v18+ required)."
  fi

  local version
  version=$(node -e "process.stdout.write(process.versions.node)")
  local major
  major=$(echo "$version" | cut -d. -f1)

  if [ "$major" -lt 18 ]; then
    error "Node.js v18 or higher is required (found v${version})."
  fi

  info "Node.js v${version} detected."
}

check_npm() {
  if ! command -v npm &>/dev/null; then
    error "npm is not installed. It should come with Node.js."
  fi
  info "npm $(npm --version) detected."
}

# ── Env setup ─────────────────────────────────────────────────────────────────

setup_env() {
  if [ -f .env.local ]; then
    warn ".env.local already exists — skipping copy."
  elif [ -f .env.local.example ]; then
    cp .env.local.example .env.local
    success "Created .env.local from .env.local.example. Edit it before running in production."
  else
    warn "No .env.local.example found — skipping env setup."
  fi
}

# ── Dependencies ──────────────────────────────────────────────────────────────

install_deps() {
  info "Installing dependencies…"
  npm install
  success "Dependencies installed."
}

# ── Summary ───────────────────────────────────────────────────────────────────

print_summary() {
  echo ""
  success "QuantEdge is ready!"
  echo ""
  echo -e "  ${BOLD}Start the dev server:${RESET}"
  echo -e "    ${CYAN}npm run dev${RESET}"
  echo ""
  echo -e "  ${BOLD}Build for production:${RESET}"
  echo -e "    ${CYAN}npm run build && npm start${RESET}"
  echo ""
}

# ── Main ──────────────────────────────────────────────────────────────────────

main() {
  echo ""
  echo -e "${BOLD}QuantEdge — chart-first trading terminal${RESET}"
  echo ""

  check_node
  check_npm
  setup_env
  install_deps
  print_summary
}

main "$@"
