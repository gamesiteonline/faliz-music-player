import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";

export type RepeatMode = "off" | "all" | "one";

export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  artwork?: string;
  uri?: string;
};

export type Playlist = { id: string; name: string; trackIds: string[] };

type Persisted = {
  profileName: string;
  favoriteIds: string[];
  playlists: Playlist[];
  historyIds: string[];
  playCounts: Record<string, number>;
  playbackRate: number;
  shuffle: boolean;
  repeat: RepeatMode;
  sleepMinutes: number | null;
};

type MusicContextValue = {
  profileName: string;
  tracks: Track[];
  favoriteIds: string[];
  playlists: Playlist[];
  historyIds: string[];
  playCounts: Record<string, number>;
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  playbackRate: number;
  shuffle: boolean;
  repeat: RepeatMode;
  sleepMinutes: number | null;
  isHydrated: boolean;
  setProfileName: (name: string) => void;
  toggleFavorite: (trackId: string) => void;
  playTrack: (track: Track) => void;
  togglePlaying: () => void;
  setCurrentTime: (time: number) => void;
  setPlaybackRate: (rate: number) => void;
  setShuffle: (value: boolean) => void;
  cycleRepeat: () => void;
  setSleepMinutes: (minutes: number | null) => void;
  createPlaylist: (name: string) => void;
  renamePlaylist: (id: string, name: string) => void;
  deletePlaylist: (id: string) => void;
  clearAllLocalData: () => Promise<void>;
  importLocalTracks: () => void;
};

const STORAGE_KEY = "faliz-music-local-v1";
const DEFAULT: Persisted = {
  profileName: "",
  favoriteIds: [],
  playlists: [],
  historyIds: [],
  playCounts: {},
  playbackRate: 1,
  shuffle: false,
  repeat: "off",
  sleepMinutes: null,
};

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: PropsWithChildren) {
  const [persisted, setPersisted] = useState<Persisted>(DEFAULT);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (value) setPersisted({ ...DEFAULT, ...JSON.parse(value) });
      })
      .catch(() => undefined)
      .finally(() => setIsHydrated(true));
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(persisted)).catch(() => undefined);
  }, [persisted, isHydrated]);

  const patch = (next: Partial<Persisted>) => setPersisted((previous) => ({ ...previous, ...next }));

  const playTrack = (track: Track) => {
    setCurrentTrack(track);
    setCurrentTime(0);
    setIsPlaying(true);
    setPersisted((previous) => ({
      ...previous,
      historyIds: [track.id, ...previous.historyIds.filter((id) => id !== track.id)].slice(0, 20),
      playCounts: { ...previous.playCounts, [track.id]: (previous.playCounts[track.id] ?? 0) + 1 },
    }));
  };

  const toggleFavorite = (trackId: string) => {
    setPersisted((previous) => ({
      ...previous,
      favoriteIds: previous.favoriteIds.includes(trackId)
        ? previous.favoriteIds.filter((id) => id !== trackId)
        : [...previous.favoriteIds, trackId],
    }));
  };

  const createPlaylist = (name: string) => {
    const cleanName = name.trim();
    if (!cleanName) return;
    patch({ playlists: [...persisted.playlists, { id: `${Date.now()}`, name: cleanName, trackIds: [] }] });
  };

  const renamePlaylist = (id: string, name: string) => {
    const cleanName = name.trim();
    if (!cleanName) return;
    patch({ playlists: persisted.playlists.map((playlist) => (playlist.id === id ? { ...playlist, name: cleanName } : playlist)) });
  };

  const deletePlaylist = (id: string) => patch({ playlists: persisted.playlists.filter((playlist) => playlist.id !== id) });

  const clearAllLocalData = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setPersisted(DEFAULT);
    setCurrentTrack(null);
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const importLocalTracks = () => {
    // Intentionally no-op in the managed build: MediaStore/file-picker discovery is native work.
  };

  const value = useMemo<MusicContextValue>(() => ({
    ...persisted,
    tracks: [],
    currentTrack,
    isPlaying,
    currentTime,
    isHydrated,
    setProfileName: (name) => patch({ profileName: name }),
    toggleFavorite,
    playTrack,
    togglePlaying: () => setIsPlaying((playing) => !playing),
    setCurrentTime,
    setPlaybackRate: (rate) => patch({ playbackRate: rate }),
    setShuffle: (shuffle) => patch({ shuffle }),
    cycleRepeat: () => patch({ repeat: persisted.repeat === "off" ? "all" : persisted.repeat === "all" ? "one" : "off" }),
    setSleepMinutes: (sleepMinutes) => patch({ sleepMinutes }),
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    clearAllLocalData,
    importLocalTracks,
  }), [persisted, currentTrack, isPlaying, currentTime, isHydrated]);

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  const value = useContext(MusicContext);
  if (!value) throw new Error("useMusic must be used inside MusicProvider");
  return value;
}
