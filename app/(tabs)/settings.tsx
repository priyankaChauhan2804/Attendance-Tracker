import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Switch, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getAttendance, resetAttendance, getGlobalStats } from "../../lib/attendance";
import { useTheme } from "../../hooks/ThemeContext";

export default function SettingsScreen() {
  const { dark, toggleDark } = useTheme();

  const [totalClassesHeld, setTotalClassesHeld] = useState(0);
  const [attended, setAttended] = useState(0);
  const [missed, setMissed] = useState(0);

  const background = dark ? "#0F1523" : "#FFFFFF";
  const card = dark ? "#1A2235" : "#F4F4F4";
  const text = dark ? "white" : "black";
  const textMuted = dark ? "#A3B4D5" : "#4A4A4A";

  useEffect(() => {
    const load = async () => {
      const records = await getAttendance();
      const stats = await getGlobalStats();

      const presentCount = records.filter((r) => r.status === "present").length;

      setTotalClassesHeld(stats.totalClasses);
      setAttended(presentCount);
      setMissed(Math.max(0, stats.totalClasses - presentCount));
    };

    load();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      <Text style={[styles.header, { color: text }]}>Settings</Text>

      {/* Progress Stats */}
      <View style={[styles.card, { backgroundColor: card }]}>
        <Text style={[styles.cardTitle, { color: textMuted }]}>
          Progress Stats
        </Text>

        <View style={styles.statRow}>
          <View style={[styles.statCard, { borderLeftColor: "#4A90E2", backgroundColor: dark ? "#141C2C" : "#E8ECF5" }]}>
            <Ionicons name="book-outline" size={26} color="#4A90E2" />
            <Text style={[styles.statValue, { color: text }]}>{totalClassesHeld}</Text>
            <Text style={[styles.statLabel, { color: textMuted }]}>Total Classes</Text>
          </View>

          <View style={[styles.statCard, { borderLeftColor: "#3DDC84", backgroundColor: dark ? "#141C2C" : "#E8F7EF" }]}>
            <Ionicons name="checkmark-circle-outline" size={26} color="#3DDC84" />
            <Text style={[styles.statValue, { color: text }]}>{attended}</Text>
            <Text style={[styles.statLabel, { color: textMuted }]}>Attended</Text>
          </View>

          <View style={[styles.statCard, { borderLeftColor: "#FFC107", backgroundColor: dark ? "#141C2C" : "#FFF5D6" }]}>
            <Ionicons name="close-circle-outline" size={26} color="#FFC107" />
            <Text style={[styles.statValue, { color: text }]}>{missed}</Text>
            <Text style={[styles.statLabel, { color: textMuted }]}>Missed</Text>
          </View>
        </View>
      </View>

      {/* Preferences */}
      <View style={[styles.card, { backgroundColor: card }]}>
        <Text style={[styles.cardTitle, { color: textMuted }]}>Preferences</Text>

        <View style={styles.toggleRow}>
          <View style={styles.toggleLeft}>
            <Ionicons name="moon" size={22} color="#7AA2FF" />
            <Text style={[styles.toggleLabel, { color: text }]}>Dark Mode</Text>
          </View>
          <Switch value={dark} onValueChange={toggleDark} />
        </View>
      </View>

      {/* Danger Zone */}
      <View style={[styles.card, { backgroundColor: card }]}>
        <Text style={styles.dangerTitle}>Danger Zone</Text>

        <TouchableOpacity style={styles.resetRow} onPress={async () => {
          await resetAttendance();
          // Reload stats after reset
          const records = await getAttendance();
          const stats = await getGlobalStats();

          setTotalClassesHeld(stats.totalClasses);
          setAttended(0);
          setMissed(stats.totalClasses); // If 0 attended, all are missed
          alert("Attendance reset!");
        }}>
          <Ionicons name="trash" size={22} color="#FF5C5C" />
          <Text style={styles.resetLabel}>Reset Attendance</Text>
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#FF5C5C"
            style={{ marginLeft: "auto" }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------------------- STYLES ---------------------- */

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 32, fontWeight: "700", marginBottom: 20 },

  card: {
    padding: 18,
    borderRadius: 16,
    marginBottom: 20,
  },

  cardTitle: { fontSize: 14, marginBottom: 12 },

  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statCard: {
    width: "30%",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    borderLeftWidth: 4,
  },

  statValue: { fontSize: 24, fontWeight: "700", marginTop: 6 },
  statLabel: { fontSize: 12, marginTop: 4 },

  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 12,
  },
  toggleLeft: { flexDirection: "row", alignItems: "center" },
  toggleLabel: { marginLeft: 12, fontSize: 16 },

  dangerTitle: {
    color: "#FF5C5C",
    fontSize: 14,
    marginBottom: 12,
  },
  resetRow: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  resetLabel: { marginLeft: 12, fontSize: 16, color: "#FF5C5C" },
});
