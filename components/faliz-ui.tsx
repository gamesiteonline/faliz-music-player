import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { PropsWithChildren, ReactNode } from "react";
import { ImageSourcePropType, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Track } from "@/lib/music-state";

export const palette = {
  bg: "#07050d",
  surface: "#14101f",
  elevated: "#1e172d",
  border: "rgba(255,255,255,0.11)",
  text: "#f9f7ff",
  muted: "#a39bb6",
  violet: "#a855f7",
  pink: "#f472d0",
  cyan: "#22d3ee",
  green: "#7ee7be",
};

export const defaultCover = require("@/assets/images/faliz-default-cover.jpg") as ImageSourcePropType;
export const heroBackdrop = require("@/assets/images/faliz-hero-backdrop.jpg") as ImageSourcePropType;

export function GlassCard({ children, style, onPress }: PropsWithChildren<{ style?: object; onPress?: () => void }>) {
  const content = <View style={[styles.card, style]}>{children}</View>;
  return onPress ? <Pressable onPress={onPress} style={({ pressed }) => [pressed && { opacity: 0.78 }]}>{content}</Pressable> : content;
}

export function SectionHeading({ eyebrow, title, action, onAction }: { eyebrow?: string; title: string; action?: string; onAction?: () => void }) {
  return <View style={styles.sectionHeader}>
    <View>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {action ? <Pressable onPress={onAction}><Text style={styles.action}>{action}</Text></Pressable> : null}
  </View>;
}

export function Artwork({ source, size = 64, radius = 18 }: { source?: string | ImageSourcePropType; size?: number; radius?: number }) {
  const imageSource = source ? (typeof source === "string" ? { uri: source } : source) : defaultCover;
  return <Image source={imageSource as any} style={{ width: size, height: size, borderRadius: radius, backgroundColor: palette.elevated }} contentFit="cover" />;
}

export function IconButton({ icon, label, onPress, active, size = 42 }: { icon: keyof typeof Ionicons.glyphMap; label?: string; onPress?: () => void; active?: boolean; size?: number }) {
  return <Pressable accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [styles.iconButton, { width: size, height: size }, active && styles.iconButtonActive, pressed && { transform: [{ scale: 0.94 }] }]}>
    <Ionicons name={icon} size={19} color={active ? palette.text : palette.muted} />
  </Pressable>;
}

export function PrimaryButton({ children, onPress, icon }: PropsWithChildren<{ onPress?: () => void; icon?: keyof typeof Ionicons.glyphMap }>) {
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.primaryButton, pressed && { opacity: 0.84 }]}>
    {icon ? <Ionicons name={icon} size={18} color="#100718" /> : null}
    <Text style={styles.primaryText}>{children}</Text>
  </Pressable>;
}

export function Chip({ children, selected, onPress, icon }: PropsWithChildren<{ selected?: boolean; onPress?: () => void; icon?: keyof typeof Ionicons.glyphMap }>) {
  return <Pressable onPress={onPress} style={[styles.chip, selected && styles.chipSelected]}>
    {icon ? <Ionicons name={icon} size={14} color={selected ? palette.text : palette.muted} /> : null}
    <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{children}</Text>
  </Pressable>;
}

export function EmptyLibrary({ onImport }: { onImport: () => void }) {
  return <GlassCard style={styles.emptyCard}>
    <View style={styles.emptyIcon}><Ionicons name="musical-notes" size={28} color={palette.cyan} /></View>
    <Text style={styles.emptyTitle}>Your library is waiting</Text>
    <Text style={styles.emptyCopy}>Bring in local tracks to build a private listening space. Nothing is uploaded, and no sample music is included.</Text>
    <PrimaryButton icon="folder-open-outline" onPress={onImport}>Add local tracks</PrimaryButton>
    <Text style={styles.disclaimer}>File discovery is prepared for a future native adapter.</Text>
  </GlassCard>;
}

export function TrackRow({ track, isFavorite, onPress, onFavorite }: { track: Track; isFavorite?: boolean; onPress?: () => void; onFavorite?: () => void }) {
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.trackRow, pressed && { opacity: 0.78 }]}>
    <Artwork source={track.artwork} size={52} radius={14} />
    <View style={{ flex: 1, marginLeft: 12 }}>
      <Text style={styles.trackTitle} numberOfLines={1}>{track.title}</Text>
      <Text style={styles.trackMeta} numberOfLines={1}>{track.artist}  ·  {track.album}</Text>
    </View>
    <Pressable onPress={onFavorite} hitSlop={8}><Ionicons name={isFavorite ? "heart" : "heart-outline"} size={19} color={isFavorite ? palette.pink : palette.muted} /></Pressable>
    <Ionicons name="ellipsis-horizontal" size={18} color={palette.muted} style={{ marginLeft: 12 }} />
  </Pressable>;
}

export function SearchField({ value, onChangeText, placeholder = "Search your library" }: { value: string; onChangeText: (text: string) => void; placeholder?: string }) {
  return <View style={styles.searchField}>
    <Ionicons name="search" size={18} color={palette.muted} />
    <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={palette.muted} style={styles.searchInput} selectionColor={palette.violet} />
    {value ? <Pressable onPress={() => onChangeText("")}><Ionicons name="close-circle" size={18} color={palette.muted} /></Pressable> : null}
  </View>;
}

export function MiniPlayer({ track, isPlaying, onPress, onToggle }: { track: Track | null; isPlaying: boolean; onPress: () => void; onToggle: () => void }) {
  if (!track) return null;
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.miniPlayer, pressed && { opacity: 0.82 }]}>
    <Artwork source={track.artwork} size={42} radius={12} />
    <View style={{ flex: 1, marginLeft: 10 }}><Text style={styles.trackTitle} numberOfLines={1}>{track.title}</Text><Text style={styles.trackMeta}>{track.artist}</Text></View>
    <IconButton icon={isPlaying ? "pause" : "play"} label={isPlaying ? "Pause" : "Play"} onPress={onToggle} active />
  </Pressable>;
}

export function ScreenHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return <View style={styles.screenHeader}><View><Text style={styles.screenTitle}>{title}</Text>{subtitle ? <Text style={styles.screenSubtitle}>{subtitle}</Text> : null}</View>{right}</View>;
}

export const styles = StyleSheet.create({
  card: { backgroundColor: "rgba(24,18,38,0.88)", borderRadius: 24, borderWidth: 1, borderColor: palette.border, padding: 18 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 12 },
  eyebrow: { color: palette.violet, fontSize: 11, fontWeight: "800", letterSpacing: 1.6, textTransform: "uppercase", marginBottom: 3 },
  sectionTitle: { color: palette.text, fontSize: 21, fontWeight: "800", letterSpacing: -0.4 },
  action: { color: palette.cyan, fontSize: 13, fontWeight: "700" },
  screenHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingBottom: 18 },
  screenTitle: { color: palette.text, fontSize: 30, fontWeight: "800", letterSpacing: -1 },
  screenSubtitle: { color: palette.muted, fontSize: 13, marginTop: 5 },
  iconButton: { alignItems: "center", justifyContent: "center", borderRadius: 99, backgroundColor: "rgba(255,255,255,0.07)" },
  iconButtonActive: { backgroundColor: palette.violet },
  primaryButton: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: palette.cyan, borderRadius: 15, paddingHorizontal: 16, paddingVertical: 12 },
  primaryText: { color: "#0b0812", fontSize: 14, fontWeight: "800" },
  chip: { flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 99, borderWidth: 1, borderColor: palette.border, paddingHorizontal: 13, paddingVertical: 9, backgroundColor: "rgba(255,255,255,0.035)" },
  chipSelected: { backgroundColor: palette.violet, borderColor: palette.violet },
  chipText: { color: palette.muted, fontSize: 12, fontWeight: "700" },
  chipTextSelected: { color: palette.text },
  emptyCard: { alignItems: "center", paddingVertical: 26, paddingHorizontal: 20 },
  emptyIcon: { width: 58, height: 58, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(34,211,238,0.11)", marginBottom: 13 },
  emptyTitle: { color: palette.text, fontSize: 18, fontWeight: "800", marginBottom: 7 },
  emptyCopy: { color: palette.muted, textAlign: "center", lineHeight: 20, fontSize: 13, maxWidth: 290, marginBottom: 16 },
  disclaimer: { color: "#70677f", fontSize: 11, marginTop: 14, textAlign: "center" },
  trackRow: { flexDirection: "row", alignItems: "center", paddingVertical: 9 },
  trackTitle: { color: palette.text, fontSize: 14, fontWeight: "700" },
  trackMeta: { color: palette.muted, fontSize: 12, marginTop: 4 },
  searchField: { flexDirection: "row", alignItems: "center", gap: 9, backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.border, borderRadius: 16, paddingHorizontal: 13, height: 48, marginBottom: 12 },
  searchInput: { flex: 1, color: palette.text, fontSize: 14 },
  miniPlayer: { flexDirection: "row", alignItems: "center", backgroundColor: "rgba(31,24,47,0.97)", borderWidth: 1, borderColor: "rgba(168,85,247,0.32)", borderRadius: 20, padding: 8, paddingLeft: 9, marginBottom: 8 },
});
