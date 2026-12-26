import type { Destination } from "@/data/destinations";
import type { Tour } from "@/data/tours";

const SINGULAR_MAP: Record<string, string> = {
  adventures: "adventure",
  beaches: "beach",
  bikes: "bike",
  destinations: "destination",
  escapes: "escape",
  expeditions: "expedition",
  getaways: "getaway",
  groups: "group",
  hills: "hill",
  hotels: "hotel",
  islands: "island",
  journeys: "journey",
  lakes: "lake",
  mountains: "mountain",
  packages: "package",
  palaces: "palace",
  rides: "ride",
  temples: "temple",
  tours: "tour",
  treks: "trek",
  trips: "trip",
  valleys: "valley",
  waterfalls: "waterfall",
  weekends: "weekend",
};

const STOP_WORDS = new Set(["in", "to", "of", "the", "and", "for", "a", "an", "with", "near", "best"]);

export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function stemToken(token: string): string {
  if (SINGULAR_MAP[token]) return SINGULAR_MAP[token];
  return token;
}

export function tokenizeQuery(query: string): string[] {
  const normalized = normalizeSearchText(query);
  if (!normalized) return [];

  const rawTokens = normalized.split(" ").filter(Boolean);
  const meaningful = rawTokens.filter((token) => !STOP_WORDS.has(token));
  const finalTokens = meaningful.length > 0 ? meaningful : rawTokens;

  return finalTokens.map(stemToken);
}

function tokenMatchesText(text: string, token: string): boolean {
  if (text.includes(token)) return true;
  if (token.length > 4 && token.endsWith("s") && text.includes(token.slice(0, -1))) {
    return true;
  }
  return false;
}

export function scoreDestinationMatch(
  dest: Destination,
  normalizedQuery: string,
  tokens: string[]
): number {
  if (tokens.length === 0) return 0;

  const nameNorm = normalizeSearchText(dest.name);
  const regionNorm = normalizeSearchText(`${dest.region} ${dest.country}`);
  const taglineNorm = normalizeSearchText(dest.tagline);
  const detailsNorm = normalizeSearchText(
    `${dest.description} ${dest.topAttractions.map((a) => a.name).join(" ")}`
  );
  const fullText = `${nameNorm} ${regionNorm} ${taglineNorm} ${detailsNorm}`;

  if (!tokens.every((token) => tokenMatchesText(fullText, token))) {
    return 0;
  }

  let score = 1;
  if (nameNorm === normalizedQuery) score += 100;
  else if (nameNorm.startsWith(normalizedQuery)) score += 60;
  else if (nameNorm.includes(normalizedQuery)) score += 45;

  if (regionNorm.includes(normalizedQuery)) score += 25;
  if (taglineNorm.includes(normalizedQuery)) score += 15;

  for (const token of tokens) {
    if (tokenMatchesText(nameNorm, token)) score += 12;
    else if (tokenMatchesText(regionNorm, token)) score += 7;
    else if (tokenMatchesText(taglineNorm, token)) score += 4;
  }

  return score;
}

export function scoreTourMatch(
  tour: Tour,
  normalizedQuery: string,
  tokens: string[]
): number {
  if (tokens.length === 0) return 0;

  const titleNorm = normalizeSearchText(tour.title);
  const destinationNorm = normalizeSearchText(tour.destination);
  const categoryAliases =
    tour.category === "adventure"
      ? "group group trip"
      : tour.category === "weekend"
        ? "weekend tour getaway"
        : tour.category === "bike"
          ? "bike ride expedition motorcycle"
          : tour.category === "trek"
            ? "trek hike trail summit"
            : "international abroad";

  const metaNorm = normalizeSearchText(
    `${tour.category} ${tour.categoryLabel} ${categoryAliases} ${tour.departure} ${tour.duration}`
  );
  const detailsNorm = normalizeSearchText(
    `${tour.summary} ${tour.highlights.join(" ")}`
  );
  const fullText = `${titleNorm} ${destinationNorm} ${metaNorm} ${detailsNorm}`;

  if (!tokens.every((token) => tokenMatchesText(fullText, token))) {
    return 0;
  }

  let score = 1;
  if (titleNorm === normalizedQuery) score += 100;
  else if (titleNorm.startsWith(normalizedQuery)) score += 60;
  else if (titleNorm.includes(normalizedQuery)) score += 45;

  if (destinationNorm.includes(normalizedQuery)) score += 30;
  if (metaNorm.includes(normalizedQuery)) score += 20;

  for (const token of tokens) {
    if (tokenMatchesText(titleNorm, token)) score += 12;
    else if (tokenMatchesText(destinationNorm, token)) score += 9;
    else if (tokenMatchesText(metaNorm, token)) score += 6;
    else if (tokenMatchesText(detailsNorm, token)) score += 2;
  }

  return score + tour.popularScore / 1000;
}
