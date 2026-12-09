import { Image } from "expo-image";
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [started, setStarted] = useState(false);
  const { width } = useWindowDimensions();
  const isCompact = width < 390;

  return (
    <View style={styles.screen}>
      <Image
        source={require("../../assets/images/welcome-bg.png")}
        contentFit="cover"
        style={styles.backgroundImage}
      />
      <View style={styles.overlay} />
      <View style={styles.purpleGlow} />
      <View style={styles.cyanGlow} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>CF</Text>
          </View>
          <Text style={styles.brandName}>CourseForge AI</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.illustrationFrame}>
            <Image
              source={require("../../assets/images/open-book.png")}
              contentFit="contain"
              style={styles.illustration}
            />
          </View>

          <Text style={[styles.title, isCompact && styles.titleCompact]}>
            Aprenda & Evolua.
          </Text>
          <Text style={styles.subtitle}>
            Crie cursos personalizados e transforme cada conquista em progresso.
          </Text>

          <View style={styles.statusRow}>
            <View style={styles.statusItem}>
              <View style={[styles.statusDot, styles.statusDotCyan]} />
              <Text style={styles.statusText}>IA personalizada</Text>
            </View>
            <View style={styles.statusItem}>
              <View style={[styles.statusDot, styles.statusDotGreen]} />
              <Text style={styles.statusText}>Progresso gamificado</Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              started ? "Jornada iniciada" : "Começar minha jornada"
            }
            onPress={() => setStarted(true)}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.primaryButtonPressed,
              started && styles.primaryButtonStarted,
            ]}
          >
            <Text style={styles.primaryButtonText}>
              {started ? "Jornada iniciada" : "Começar minha jornada"}
            </Text>
            <Text style={styles.primaryButtonIcon}>
              {started ? "+50 XP" : "→"}
            </Text>
          </Pressable>

          {started && (
            <Text style={styles.rewardText}>Primeiro passo desbloqueado</Text>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0b0c15",
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  overlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(11, 12, 21, 0.82)",
  },
  purpleGlow: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    top: -120,
    right: -120,
    backgroundColor: "rgba(126, 34, 206, 0.22)",
  },
  cyanGlow: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    bottom: 70,
    left: -130,
    backgroundColor: "rgba(56, 189, 248, 0.12)",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  brandMark: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    backgroundColor: "rgba(168, 85, 247, 0.18)",
    borderWidth: 1,
    borderColor: "rgba(168, 85, 247, 0.55)",
  },
  brandMarkText: {
    color: "#c084fc",
    fontSize: 13,
    fontWeight: "900",
  },
  brandName: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 0.8,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  illustrationFrame: {
    width: 150,
    height: 150,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    borderRadius: 75,
    backgroundColor: "rgba(168, 85, 247, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(168, 85, 247, 0.28)",
  },
  illustration: {
    width: 116,
    height: 116,
  },
  title: {
    color: "#ffffff",
    fontSize: 36,
    lineHeight: 42,
    textAlign: "center",
    fontWeight: "900",
  },
  titleCompact: {
    fontSize: 32,
    lineHeight: 38,
  },
  subtitle: {
    maxWidth: 360,
    marginTop: 12,
    color: "#94a3b8",
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
  statusRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 22,
  },
  statusItem: {
    height: 36,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "rgba(17, 24, 39, 0.88)",
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 7,
  },
  statusDotCyan: {
    backgroundColor: "#38bdf8",
  },
  statusDotGreen: {
    backgroundColor: "#10b981",
  },
  statusText: {
    color: "#cbd5e1",
    fontSize: 11,
    fontWeight: "700",
  },
  footer: {
    paddingBottom: 18,
  },
  primaryButton: {
    height: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    borderRadius: 18,
    backgroundColor: "#a855f7",
    borderWidth: 1,
    borderColor: "#c084fc",
    shadowColor: "#a855f7",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.38,
    shadowRadius: 16,
  },
  primaryButtonPressed: {
    opacity: 0.86,
  },
  primaryButtonStarted: {
    backgroundColor: "#10b981",
    borderColor: "#34d399",
    shadowColor: "#10b981",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
  },
  primaryButtonIcon: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "900",
  },
  rewardText: {
    height: 28,
    paddingTop: 9,
    color: "#fbbf24",
    fontSize: 12,
    fontWeight: "800",
    textAlign: "center",
  },
});
