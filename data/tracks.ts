export const platformOrder = [
  { id: "youtube", label: "YouTube" },
  { id: "youtubeMusic", label: "YouTube Music" },
  { id: "spotify", label: "Spotify" },
  { id: "appleMusic", label: "Apple Music" },
  { id: "deezer", label: "Deezer" },
  { id: "amazonMusic", label: "Amazon Music" },
  { id: "tidal", label: "TIDAL" },
  { id: "tiktok", label: "TikTok" },
  { id: "instagram", label: "Instagram" },
] as const;

export type PlatformId = (typeof platformOrder)[number]["id"];

export const genreOrder = [
  { id: "trap", label: "Trap" },
  { id: "pop", label: "Pop" },
  { id: "pagode", label: "Pagode" },
] as const;

export type GenreId = (typeof genreOrder)[number]["id"];

export function getGenreLabel(genre: GenreId) {
  return genreOrder.find((item) => item.id === genre)?.label ?? genre;
}

/** "trap, pop e pagode" — for bios and playlist blurbs. */
export function getGenreListCopy(options?: { capitalize?: boolean }) {
  const labels = genreOrder.map((item) =>
    options?.capitalize ? item.label : item.label.toLowerCase(),
  );
  if (labels.length <= 1) return labels[0] ?? "";
  if (labels.length === 2) return `${labels[0]} e ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")} e ${labels[labels.length - 1]}`;
}

export type Track = {
  id: string;
  title: string;
  version?: string;
  genre: GenreId;
  cover: string;
  featured?: boolean;
  releaseDate?: string;
  youtubeId?: string;
  preview: string;
  accentColor: string;
  platforms: Record<PlatformId, string | null>;
};

export function formatReleaseDate(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
}

function emptyPlatforms(): Record<PlatformId, string | null> {
  return {
    youtube: null,
    youtubeMusic: null,
    spotify: null,
    appleMusic: null,
    deezer: null,
    amazonMusic: null,
    tidal: null,
    tiktok: null,
    instagram: null,
  };
}

function platforms(youtubeId: string): Record<PlatformId, string | null> {
  return {
    ...emptyPlatforms(),
    youtube: `https://www.youtube.com/watch?v=${youtubeId}`,
    youtubeMusic: `https://music.youtube.com/watch?v=${youtubeId}`,
  };
}

export const tracks: Track[] = [
  {
    id: "depois-da-meia-noite",
    title: "Depois da Meia-Noite",
    version: "Versão Alternativa",
    genre: "trap",
    cover: "/covers/depois-da-meia-noite.webp",
    featured: true,
    releaseDate: "2026-09-10",
    youtubeId: "7YV6_TIeEtI",
    preview: "/previews/depois-da-meia-noite.mp3",
    accentColor: "#e10600",
    platforms: {
      ...platforms("7YV6_TIeEtI"),
      spotify: "https://open.spotify.com/track/61rX0ngNmlWfTnRqzi6CwC",
      appleMusic:
        "https://music.apple.com/br/album/depois-da-meia-noite/6804056774?i=6804056777",
      deezer: "https://www.deezer.com/track/4238673912",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HG3GG8P9",
      tidal: "https://tidal.com/track/554539022",
      tiktok:
        "https://www.tiktok.com/music/Depois-da-Meia-Noite-7676612461164840977",
      instagram: "https://www.instagram.com/reels/audio/1623949082669772",
    },
  },
  {
    id: "fica",
    title: "Fica",
    version: "Versão Pop Alternativa",
    genre: "pop",
    cover: "/covers/fica.webp",
    releaseDate: "2026-09-24",
    youtubeId: "60iEM8L4Q58",
    preview: "/previews/fica.mp3",
    accentColor: "#e91e8c",
    platforms: {
      ...platforms("60iEM8L4Q58"),
      spotify: "https://open.spotify.com/track/3hKgOA50LoJeRoPKTwTGUi",
      appleMusic:
        "https://music.apple.com/br/album/fica/6804056233?i=6804056235",
      deezer: "https://www.deezer.com/track/4238673462",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HG39F3R3",
      tidal: "https://tidal.com/track/554538950",
      tiktok: "https://www.tiktok.com/music/Fica-7676627402328557585",
      instagram: "https://www.instagram.com/reels/audio/1729016225048926",
    },
  },
  {
    id: "linha-invisivel",
    title: "Linha Invisível",
    genre: "trap",
    cover: "/covers/linha-invisivel.webp",
    releaseDate: "2026-10-01",
    youtubeId: "Mrc5j2mnovo",
    preview: "/previews/linha-invisivel.mp3",
    accentColor: "#c026d3",
    platforms: {
      ...platforms("Mrc5j2mnovo"),
      spotify: "https://open.spotify.com/track/6HdXwIFU0UXIwVS7nkUvXk",
      appleMusic:
        "https://music.apple.com/br/album/linha-invisível-single/6811682644?i=6811682645",
      deezer: "https://www.deezer.com/track/4284074142",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HJP7GW4J",
      tidal: "https://tidal.com/track/560924325",
      tiktok: "https://www.tiktok.com/music/Linha-Invisível-7685131426731886609",
      instagram: "https://www.instagram.com/reels/audio/2541941496308882",
    },
  },
  {
    id: "meu-ourinho-branco",
    title: "Meu Ourinho Branco",
    version: "Versão Pop Alternativa",
    genre: "pop",
    cover: "/covers/meu-ourinho-branco.webp",
    releaseDate: "2026-10-08",
    youtubeId: "SghuW7_NeyU",
    preview: "/previews/meu-ourinho-branco.mp3",
    accentColor: "#d4a017",
    platforms: {
      ...platforms("SghuW7_NeyU"),
      spotify: "https://open.spotify.com/track/0SBnpPLn1beZx1BytByzNH",
      appleMusic:
        "https://music.apple.com/br/album/meu-ourinho-branco/6806435436?i=6806435437",
      deezer: "https://www.deezer.com/track/4252827711",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HHR2HJPP",
      tidal: "https://tidal.com/track/556600666",
      tiktok: "https://www.tiktok.com/music/Meu-Ourinho-Branco-7679246364145584145",
      instagram: "https://www.instagram.com/reels/audio/1694447628326112",
    },
  },
  {
    id: "fica-pop-version",
    title: "Fica",
    version: "Versão Pop",
    genre: "pop",
    cover: "/covers/fica-pop-version-v2.webp",
    releaseDate: "2026-12-10",
    youtubeId: "JqWirU3-BvE",
    preview: "/previews/fica-pop-version.mp3",
    accentColor: "#e91e8c",
    platforms: {
      ...platforms("JqWirU3-BvE"),
      spotify: "https://open.spotify.com/track/7wP5TgHYogXB8y1hb13EvA",
      appleMusic: "https://music.apple.com/br/song/fica/6832797666",
      deezer: "https://www.deezer.com/track/4403861941",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HR4BKR7W",
      tidal: "https://tidal.com/track/577498564",
      tiktok: "https://www.tiktok.com/music/Fica-7706357234402232321",
      instagram: "https://www.instagram.com/reels/audio/30256359153964164",
    },
  },
  {
    id: "meu-ourinho-branco-pop-version",
    title: "Meu Ourinho Branco",
    version: "Versão Pop",
    genre: "pop",
    cover: "/covers/meu-ourinho-branco-pop-version-v2.webp",
    releaseDate: "2026-12-03",
    youtubeId: "qbMf0R49iog",
    preview: "/previews/meu-ourinho-branco-pop-version.mp3",
    accentColor: "#d4a017",
    platforms: {
      ...platforms("qbMf0R49iog"),
      spotify: "https://open.spotify.com/track/0gv3qPxrgBoo4whyRQvIwk",
      appleMusic:
        "https://music.apple.com/br/album/meu-ourinho-branco/6832797697?i=6832797698",
      deezer: "https://www.deezer.com/track/4403862351",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HR4KVRWY",
      tidal: "https://tidal.com/track/577498605",
      tiktok: "https://www.tiktok.com/music/Meu-Ourinho-Branco-7706353376024709121",
      instagram: "https://www.instagram.com/reels/audio/1700072555034083",
    },
  },
  {
    id: "nao-sai-da-minha-cabeca",
    title: "Não Sai da Minha Cabeça",
    genre: "trap",
    cover: "/covers/nao-sai-da-minha-cabeca.webp",
    releaseDate: "2026-10-15",
    youtubeId: "3f0PmZV1Rwo",
    preview: "/previews/nao-sai-da-minha-cabeca.mp3",
    accentColor: "#2563eb",
    platforms: {
      ...platforms("3f0PmZV1Rwo"),
      spotify: "https://open.spotify.com/track/0ruAg6j3mpg06vem9u79wZ",
      appleMusic:
        "https://music.apple.com/br/album/não-sai-da-minha-cabeça/6811681580?i=6811681581",
      deezer: "https://www.deezer.com/track/4284074022",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HJP5V8GC",
      tidal: "https://tidal.com/track/560924310",
      tiktok:
        "https://www.tiktok.com/music/Não-Sai-da-Minha-Cabeça-7685108627459409936",
      instagram: "https://www.instagram.com/reels/audio/1526466322833416",
    },
  },
  {
    id: "fica-quinhas-version",
    title: "Fica",
    genre: "trap",
    cover: "/covers/fica-quinhas-version.webp",
    releaseDate: "2026-10-22",
    youtubeId: "CQ5mNTQQRZ0",
    preview: "/previews/fica-quinhas-version.mp3",
    accentColor: "#e91e8c",
    platforms: {
      ...platforms("CQ5mNTQQRZ0"),
      spotify: "https://open.spotify.com/track/1h1zHxJV1hWERH47FYXoqJ",
      appleMusic:
        "https://music.apple.com/br/album/fica/6813154624?i=6813154625",
      deezer: "https://www.deezer.com/track/4292117352",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HK6BJPMW",
      tidal: "https://tidal.com/track/561944227",
      tiktok: "https://www.tiktok.com/music/Fica-7686549530880067601",
      instagram: "https://www.instagram.com/reels/audio/1449723156997747",
    },
  },
  {
    id: "meu-ourinho-branco-quinhas-version",
    title: "Meu Ourinho Branco",
    genre: "trap",
    cover: "/covers/meu-ourinho-branco-quinhas-version.webp",
    releaseDate: "2026-10-08",
    youtubeId: "Remvx0xmARI",
    preview: "/previews/meu-ourinho-branco-quinhas-version.mp3",
    accentColor: "#d4a017",
    platforms: {
      ...platforms("Remvx0xmARI"),
      spotify: "https://open.spotify.com/track/2kYgFRG9G5Qhxh9TdxcR2k",
      appleMusic:
        "https://music.apple.com/br/album/meu-ourinho-branco/6812445133?i=6812445136",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HJX2X274",
      tidal: "https://tidal.com/track/561430489",
      tiktok: "https://www.tiktok.com/music/Meu-Ourinho-Branco-7685773087485528080",
      instagram: "https://www.instagram.com/reels/audio/934829662521939",
    },
  },
  {
    id: "depois-da-meia-noite-quinhas-version",
    title: "Depois da Meia-Noite",
    genre: "trap",
    cover: "/covers/depois-da-meia-noite-quinhas-version.webp",
    releaseDate: "2026-10-29",
    youtubeId: "Dw1rgr-jPEY",
    preview: "/previews/depois-da-meia-noite-quinhas-version.mp3",
    accentColor: "#e10600",
    platforms: {
      ...platforms("Dw1rgr-jPEY"),
      spotify: "https://open.spotify.com/track/4g0GfL52el7wNI3HiCd4dk",
      appleMusic:
        "https://music.apple.com/br/album/depois-da-meia-noite/6813154507?i=6813154508",
      deezer: "https://www.deezer.com/track/4292153002",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HK5Y4D44",
      tidal: "https://tidal.com/track/561949710",
      tiktok:
        "https://www.tiktok.com/music/Depois-da-Meia-Noite-7686550443159160833",
      instagram: "https://www.instagram.com/reels/audio/1538051508007218",
    },
  },
  {
    id: "mais-tempo",
    title: "Mais Tempo",
    genre: "trap",
    cover: "/covers/mais-tempo.webp",
    releaseDate: "2026-11-26",
    youtubeId: "q2kMYpGAizI",
    preview: "/previews/mais-tempo.mp3",
    accentColor: "#50C43C",
    platforms: {
      ...platforms("q2kMYpGAizI"),
      spotify: "https://open.spotify.com/track/4YmUNjwwEjDiCWDJATBlKd",
      appleMusic:
        "https://music.apple.com/br/album/mais-tempo/6831815332?i=6831815333",
      deezer: "https://www.deezer.com/track/4397555421",
      amazonMusic: "https://music.amazon.com.br/albums/B0HQQVH2ZN",
      tidal: "https://tidal.com/track/576776938",
      tiktok: "https://www.tiktok.com/music/Mais-Tempo-7705202209865500673",
      instagram: "https://www.instagram.com/reels/audio/1152063013860184",
    },
  },
  {
    id: "mais-tempo-pop",
    title: "Mais Tempo",
    version: "Versão Pop",
    genre: "pop",
    cover: "/covers/mais-tempo-pop.webp",
    releaseDate: "2026-12-07",
    youtubeId: "m_q1LoRQgYA",
    preview: "/previews/mais-tempo-pop-version.mp3",
    accentColor: "#50C43C",
    platforms: {
      ...platforms("m_q1LoRQgYA"),
      spotify: "https://open.spotify.com/track/3oHzAgxXHd2QoYl6qkT5yE",
      appleMusic:
        "https://music.apple.com/br/album/mais-tempo/6835262500?i=6835262501",
      deezer: "https://www.deezer.com/track/4416099141",
      amazonMusic: "https://music.amazon.com.br/tracks/B0HRT9LBXL",
      tidal: "https://tidal.com/track/579402179",
      tiktok: "https://www.tiktok.com/music/Mais-Tempo-7708573826020132870",
      instagram: "https://www.instagram.com/reels/audio/1856882015306321",
    },
  },
  {
    id: "o-que-e-amar",
    title: "O que é amar",
    genre: "trap",
    cover: "/covers/o-que-e-amar.webp",
    releaseDate: "2026-12-17",
    youtubeId: "YlHPi3E11c0",
    preview: "/previews/o-que-e-amar.mp3",
    accentColor: "#B8BCC4",
    platforms: platforms("YlHPi3E11c0"),
  },
  {
    id: "o-que-e-amar-pagode",
    title: "O que é amar",
    version: "Versão Pagode",
    genre: "pagode",
    cover: "/covers/o-que-e-amar-pagode-v2.webp",
    releaseDate: "2026-12-14",
    youtubeId: "Er2tc_xVz7M",
    preview: "/previews/o-que-e-amar-pagode.mp3",
    accentColor: "#F07818",
    platforms: platforms("Er2tc_xVz7M"),
  },
  {
    id: "linha-invisivel-pagode",
    title: "Linha Invisível",
    version: "Versão Pagode",
    genre: "pagode",
    cover: "/covers/linha-invisivel-pagode.webp",
    releaseDate: "2026-12-21",
    youtubeId: "5e9J8qls-DA",
    preview: "/previews/linha-invisivel-pagode-version.mp3",
    accentColor: "#F07818",
    platforms: platforms("5e9J8qls-DA"),
  },
  {
    id: "mais-tempo-pagode",
    title: "Mais Tempo",
    version: "Versão Pagode",
    genre: "pagode",
    cover: "/covers/mais-tempo-pagode.webp",
    releaseDate: "2026-12-24",
    youtubeId: "zjgu89Ihs8g",
    preview: "/previews/mais-tempo-pagode-version.mp3",
    accentColor: "#F07818",
    platforms: platforms("zjgu89Ihs8g"),
  },
];

export const featuredTrack =
  tracks.find((track) => track.featured) ?? tracks[0];

/**
 * Latest released drops (America/Sao_Paulo calendar day).
 * Same-day ties: featured flag, then later version variants.
 */
export function getRecentDrops(limit = 2, today = new Date()): Track[] {
  const todayIso = getTodayIso(today);
  return tracks
    .filter((track) => track.releaseDate && track.releaseDate <= todayIso)
    .sort((a, b) => {
      const byDate = b.releaseDate!.localeCompare(a.releaseDate!);
      if (byDate !== 0) return byDate;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return versionRank(b) - versionRank(a);
    })
    .slice(0, limit);
}

export function getCurrentDrop(today = new Date()): Track {
  return getRecentDrops(1, today)[0] ?? featuredTrack;
}

function compareReleaseDate(a: Track, b: Track) {
  if (!a.releaseDate && !b.releaseDate) return 0;
  if (!a.releaseDate) return 1;
  if (!b.releaseDate) return -1;
  return a.releaseDate.localeCompare(b.releaseDate);
}

function compareTrackVersions(a: Track, b: Track) {
  const aRank = versionRank(a);
  const bRank = versionRank(b);
  if (aRank !== bRank) return aRank - bRank;
  return compareReleaseDate(a, b);
}

function versionRank(track: Track) {
  if (!track.version) return 0;
  const version = track.version.trim().toLowerCase();
  // Oficial → genre cut ("Versão Pop" / "Versão Pagode") → genre alt → generic alt → other
  if (version === "versão alternativa") return 3;
  if (/^versão .+ alternativa$/.test(version)) return 2;
  if (/^versão .+/.test(version)) return 1;
  return 4;
}

/** Label for version tabs / UI. */
export function getVersionLabel(track: Track) {
  return track.version ?? "Oficial";
}

/** All releases that share a title (official first). */
export function getTrackVersions(track: Track) {
  return tracks
    .filter((item) => item.title === track.title)
    .sort(compareTrackVersions);
}

export function getTracksByGenre(genre: GenreId) {
  return tracks
    .filter((track) => track.genre === genre)
    .sort((a, b) => {
      if (!a.releaseDate && !b.releaseDate) return 0;
      if (!a.releaseDate) return 1;
      if (!b.releaseDate) return -1;
      return b.releaseDate.localeCompare(a.releaseDate);
    });
}

function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim();
}

/** Local catalog search: title, version, genre. Newest first within score. */
export function searchTracks(query: string, limit = 12): Track[] {
  const needle = normalizeSearch(query);
  if (!needle) return getRecentDrops(Math.min(limit, 6));

  const scored = tracks
    .map((track) => {
      const title = normalizeSearch(track.title);
      const version = normalizeSearch(track.version ?? "oficial");
      const genre = getGenreLabel(track.genre).toLowerCase();
      const haystack = `${title} ${version} ${genre}`;

      let score = 0;
      if (title === needle) score = 100;
      else if (title.startsWith(needle)) score = 80;
      else if (title.includes(needle)) score = 60;
      else if (version.includes(needle)) score = 40;
      else if (haystack.includes(needle)) score = 25;
      else return null;

      return { track, score };
    })
    .filter((item): item is { track: Track; score: number } => item !== null)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const aDate = a.track.releaseDate ?? "";
      const bDate = b.track.releaseDate ?? "";
      return bDate.localeCompare(aDate);
    });

  return scored.slice(0, limit).map((item) => item.track);
}

export type ReleaseStatus = "released" | "upcoming" | "tba";
export type AgendaStatus = "available" | "next" | "soon" | "tba";

export function formatShortReleaseDate(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
}

/** Calendar day in America/Sao_Paulo as YYYY-MM-DD. */
export function getTodayIso(today = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(today);
}

export function getReleaseStatus(
  track: Track,
  today = new Date(),
): ReleaseStatus {
  if (!track.releaseDate) return "tba";
  return track.releaseDate <= getTodayIso(today) ? "released" : "upcoming";
}

/** Full release timeline, dated first then TBA. */
export function getReleaseSchedule() {
  return [...tracks].sort(compareReleaseDate);
}

/**
 * Agenda labels: only the first future dated release is "next";
 * later dated ones are "soon"; undated are "tba".
 */
export function getAgendaStatuses(today = new Date()) {
  const schedule = getReleaseSchedule();
  const statuses = new Map<string, AgendaStatus>();
  let assignedNext = false;

  for (const track of schedule) {
    const status = getReleaseStatus(track, today);

    if (status === "released") {
      statuses.set(track.id, "available");
      continue;
    }

    if (status === "tba") {
      statuses.set(track.id, "tba");
      continue;
    }

    if (!assignedNext) {
      statuses.set(track.id, "next");
      assignedNext = true;
    } else {
      statuses.set(track.id, "soon");
    }
  }

  return statuses;
}

/** Stable first paint (no "today") — avoids SSR/client date mismatches. */
export function getAgendaStatusesPlaceholder() {
  const statuses = new Map<string, AgendaStatus>();
  for (const track of getReleaseSchedule()) {
    statuses.set(track.id, track.releaseDate ? "soon" : "tba");
  }
  return statuses;
}
