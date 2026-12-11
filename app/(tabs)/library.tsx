import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { EmptyLibrary, GlassCard, IconButton, SearchField, ScreenHeader, Chip, palette, styles as ui } from "@/components/faliz-ui";
import { useMusic } from "@/lib/music-state";

export default function LibraryScreen() {
  const { tracks, importLocalTracks } = useMusic();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Recently added");
  const filtered = useMemo(() => tracks.filter((track) => `${track.title} ${track.artist} ${track.album}`.toLowerCase().includes(query.toLowerCase())), [tracks, query]);
  const addTracks = () => { importLocalTracks(); const message = "Android MediaStore and file-picker discovery are not connected in this managed build yet."; if (Platform.OS === "web" && typeof window !== "undefined") window.alert(message); else Alert.alert("Local library", message); };
  return <View style={page.container}><ScrollView contentContainerStyle={page.content} showsVerticalScrollIndicator={false}>
    <ScreenHeader title="Library" subtitle={`${tracks.length} tracks · stored on this device`} right={<IconButton icon="options-outline" label="Library options" />} />
    <SearchField value={query} onChangeText={setQuery} />
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={page.chips}><Chip selected={filter === "All"} onPress={() => setFilter("All")} icon="library-outline">All</Chip><Chip selected={filter === "Favorites"} onPress={() => setFilter("Favorites")} icon="heart-outline">Favorites</Chip><Chip selected={filter === "Recent"} onPress={() => setFilter("Recent")} icon="time-outline">Recent</Chip><Chip selected={filter === "Albums"} onPress={() => setFilter("Albums")} icon="disc-outline">Albums</Chip></ScrollView>
    <View style={page.sortRow}><Text style={ui.trackMeta}>BROWSE {filter.toUpperCase()}</Text><Pressable onPress={() => setSort(sort === "Recently added" ? "A–Z" : "Recently added")} style={page.sort}><Ionicons name="swap-vertical" size={14} color={palette.cyan} /><Text style={page.sortText}>{sort}</Text></Pressable></View>
    {filtered.length === 0 ? <EmptyLibrary onImport={addTracks} /> : <GlassCard style={{ paddingVertical: 6 }}>{filtered.map((track) => <Text key={track.id}>{track.title}</Text>)}</GlassCard>}
    <GlassCard style={page.storageCard}><View style={page.storageIcon}><Ionicons name="shield-checkmark-outline" size={21} color={palette.green} /></View><View style={{ flex: 1 }}><Text style={ui.trackTitle}>Private by default</Text><Text style={ui.trackMeta}>Your library, profile, and playlists stay local to this device.</Text></View></GlassCard>
    <View style={{ height: 24 }} />
  </ScrollView></View>;
}

const page = StyleSheet.create({ container: { flex: 1, backgroundColor: palette.bg }, content: { padding: 18 }, chips: { gap: 8, paddingBottom: 20 }, sortRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }, sort: { flexDirection: "row", gap: 5, alignItems: "center", paddingVertical: 6 }, sortText: { color: palette.cyan, fontSize: 12, fontWeight: "700" }, storageCard: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 18, padding: 14, borderRadius: 20 }, storageIcon: { width: 40, height: 40, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(126,231,190,0.1)" } });
