import { Ionicons } from "@expo/vector-icons";
import { ImageBackground } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EmptyLibrary, GlassCard, IconButton, MiniPlayer, PrimaryButton, SectionHeading, heroBackdrop, palette, styles as ui } from "@/components/faliz-ui";
import { useMusic } from "@/lib/music-state";

function info(title: string, message: string) {
  if (Platform.OS === "web" && typeof window !== "undefined") window.alert(`${title}\n\n${message}`);
  else Alert.alert(title, message);
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profileName, setProfileName, isHydrated, currentTrack, isPlaying, togglePlaying, importLocalTracks } = useMusic();
  const [nameDraft, setNameDraft] = useState("");
  const showOnboarding = isHydrated && !profileName;
  const saveName = () => { const name = nameDraft.trim(); if (!name) return; setProfileName(name); };
  const addTracks = () => { importLocalTracks(); info("Local library", "The managed Expo build is ready for local track discovery, but Android MediaStore and file-picker wiring are not connected yet."); };
  const greeting = profileName ? `Good evening, ${profileName}` : "Your listening space";

  return <View style={[page.container, { paddingTop: Math.max(insets.top, 14) }]}>
    <ScrollView contentContainerStyle={page.content} showsVerticalScrollIndicator={false}>
      <View style={page.topline}><View><Text style={ui.eyebrow}>GAMESITEONLINE · TANZANIA</Text><Text style={page.wordmark}>FALIZ <Text style={{ color: palette.violet }}>MUSIC</Text></Text></View><IconButton icon="notifications-outline" label="Notifications" /></View>
      <Text style={page.greeting}>{greeting}</Text>
      <Text style={page.subhead}>Your library, your atmosphere.</Text>

      <ImageBackground source={heroBackdrop as any} imageStyle={page.heroImage} style={page.hero}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(8,5,16,0.42)" }]} />
        <View style={page.heroContent}><Text style={page.heroKicker}>PRIVATE LISTENING LOUNGE</Text><Text style={page.heroTitle}>Make space for the tracks that move you.</Text><Text style={page.heroCopy}>A local-first player with room for your mood, your queue, and your rhythm.</Text><View style={page.heroButtons}><PrimaryButton icon="folder-open-outline" onPress={addTracks}>Add music</PrimaryButton><Pressable onPress={() => router.push("/(tabs)/library" as any)} style={page.secondaryButton}><Text style={page.secondaryText}>Browse library</Text><Ionicons name="arrow-forward" size={15} color={palette.text} /></Pressable></View></View>
      </ImageBackground>

      <View style={page.statRow}><GlassCard style={page.stat}><Text style={page.statNumber}>0</Text><Text style={page.statLabel}>TRACKS</Text></GlassCard><GlassCard style={page.stat}><Text style={page.statNumber}>0</Text><Text style={page.statLabel}>FAVORITES</Text></GlassCard><GlassCard style={page.stat}><Text style={page.statNumber}>LOCAL</Text><Text style={page.statLabel}>BY DEFAULT</Text></GlassCard></View>

      <SectionHeading eyebrow="Your collection" title="Library" action="Open" onAction={() => router.push("/(tabs)/library" as any)} />
      <EmptyLibrary onImport={addTracks} />

      <SectionHeading eyebrow="Shape the space" title="Moods" />
      <View style={page.moodRow}><Mood label="Midnight" icon="moon" color="#6d5dfc" /><Mood label="Energy" icon="flash" color="#f472b6" /><Mood label="Focus" icon="bulb" color="#22d3ee" /></View>

      <SectionHeading eyebrow="Keep it close" title="Playlists" action="Manage" onAction={() => router.push("/(tabs)/playlists" as any)} />
      <GlassCard style={page.playlistEmpty}><View style={page.playlistGlyph}><Ionicons name="albums-outline" size={22} color={palette.pink} /></View><View style={{ flex: 1 }}><Text style={ui.trackTitle}>Your first playlist is one tap away</Text><Text style={ui.trackMeta}>Save the sounds you want to return to.</Text></View><Ionicons name="chevron-forward" size={18} color={palette.muted} /></GlassCard>
      <View style={{ height: currentTrack ? 78 : 24 }} />
    </ScrollView>
    <MiniPlayer track={currentTrack} isPlaying={isPlaying} onPress={() => router.push("/player" as any)} onToggle={togglePlaying} />

    <Modal visible={showOnboarding} transparent animationType="fade" onRequestClose={() => undefined}>
      <View style={page.modalBackdrop}><View style={page.onboarding}><View style={page.onboardingIcon}><Ionicons name="musical-notes" size={30} color={palette.cyan} /></View><Text style={page.modalTitle}>Set your listening name</Text><Text style={page.modalCopy}>FALIZ MUSIC keeps this profile on your device so the home screen feels like yours.</Text><TextInput autoFocus value={nameDraft} onChangeText={setNameDraft} placeholder="Your name" placeholderTextColor={palette.muted} style={page.nameInput} onSubmitEditing={saveName} /><PrimaryButton onPress={saveName}>Continue to FALIZ</PrimaryButton><Text style={page.modalFootnote}>You can change this later in Settings.</Text></View></View>
    </Modal>
  </View>;
}

function Mood({ label, icon, color }: { label: string; icon: keyof typeof Ionicons.glyphMap; color: string }) {
  return <Pressable style={({ pressed }) => [page.mood, { borderColor: `${color}66` }, pressed && { opacity: 0.78 }]}><View style={[page.moodIcon, { backgroundColor: `${color}22` }]}><Ionicons name={icon} size={19} color={color} /></View><Text style={page.moodLabel}>{label}</Text></Pressable>;
}

const page = StyleSheet.create({
  container: { flex: 1, backgroundColor: palette.bg },
  content: { paddingHorizontal: 18, paddingBottom: 20, gap: 0 },
  topline: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  wordmark: { color: palette.text, fontSize: 17, letterSpacing: 2, fontWeight: "900" },
  greeting: { color: palette.text, fontSize: 29, fontWeight: "800", letterSpacing: -1, marginTop: 25 },
  subhead: { color: palette.muted, fontSize: 14, marginTop: 5, marginBottom: 18 },
  hero: { minHeight: 270, overflow: "hidden", borderRadius: 28, marginBottom: 16, backgroundColor: palette.elevated },
  heroImage: { borderRadius: 28, opacity: 0.75 },
  heroContent: { flex: 1, justifyContent: "flex-end", padding: 21 },
  heroKicker: { color: palette.cyan, fontSize: 10, fontWeight: "900", letterSpacing: 1.6, marginBottom: 8 },
  heroTitle: { color: palette.text, fontSize: 27, lineHeight: 31, fontWeight: "900", maxWidth: 330, letterSpacing: -0.7 },
  heroCopy: { color: "#d4cfe1", fontSize: 13, lineHeight: 19, marginTop: 9, maxWidth: 300 },
  heroButtons: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 16 },
  secondaryButton: { flexDirection: "row", alignItems: "center", gap: 5, paddingVertical: 11 },
  secondaryText: { color: palette.text, fontSize: 13, fontWeight: "700" },
  statRow: { flexDirection: "row", gap: 8, marginBottom: 25 },
  stat: { flex: 1, padding: 13, borderRadius: 18 },
  statNumber: { color: palette.text, fontSize: 16, fontWeight: "900" },
  statLabel: { color: palette.muted, fontSize: 9, letterSpacing: 1.1, fontWeight: "800", marginTop: 4 },
  moodRow: { flexDirection: "row", gap: 8, marginBottom: 25 },
  mood: { flex: 1, borderRadius: 18, borderWidth: 1, backgroundColor: palette.surface, padding: 13 },
  moodIcon: { width: 32, height: 32, borderRadius: 12, alignItems: "center", justifyContent: "center", marginBottom: 9 },
  moodLabel: { color: palette.text, fontWeight: "800", fontSize: 12 },
  playlistEmpty: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 20 },
  playlistGlyph: { width: 42, height: 42, borderRadius: 14, backgroundColor: "rgba(244,114,182,0.12)", alignItems: "center", justifyContent: "center" },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.72)", alignItems: "center", justifyContent: "center", padding: 24 },
  onboarding: { backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.border, borderRadius: 28, padding: 24, width: "100%", maxWidth: 390 },
  onboardingIcon: { width: 60, height: 60, borderRadius: 21, backgroundColor: "rgba(34,211,238,0.12)", alignItems: "center", justifyContent: "center", marginBottom: 15 },
  modalTitle: { color: palette.text, fontSize: 24, fontWeight: "900", letterSpacing: -0.5 },
  modalCopy: { color: palette.muted, lineHeight: 20, marginTop: 7, marginBottom: 17 },
  nameInput: { color: palette.text, backgroundColor: "rgba(255,255,255,0.055)", borderWidth: 1, borderColor: palette.border, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 13, marginBottom: 13 },
  modalFootnote: { color: "#746b81", fontSize: 11, textAlign: "center", marginTop: 14 },
});
