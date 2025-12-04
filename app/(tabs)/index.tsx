import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
import BackButton from "../../components/BackButton";
import QRScanner from "../../components/QRScanner";
import { saveAttendance, getAttendance } from "../../lib/attendance";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../hooks/ThemeContext";

export default function DashboardScreen() {
  const { dark } = useTheme();
  const [showScanner, setShowScanner] = useState(false);
  const [classes, setClasses] = useState(0);
  const [loading, setLoading] = useState(true);

  const bg = dark ? "#0f172a" : "#FFFFFF";
  const card = dark ? "rgba(30,41,59,0.7)" : "#F3F4F6";
  const text = dark ? "white" : "black";
  const textMuted = dark ? "#cbd5e1" : "#444";

  useEffect(() => {
    loadAttendance();
  }, []);

  async function loadAttendance() {
    try {
      setLoading(true);
      const c = await getAttendance();
      setClasses(c.length);
    } catch (error) {
      console.error("Error loading attendance:", error);
    } finally {
      setLoading(false);
    }
  }

  const handleScan = async (value: string) => {
    // Close scanner modal immediately
    setShowScanner(false);

    if (value === "ATTENDANCE_MARK") {
      try {
        await saveAttendance({ status: 'present', date: new Date().toISOString() });
        await loadAttendance();

        // Show success message after modal is closed
        setTimeout(() => {
          alert("Attendance marked successfully!");
        }, 300);
      } catch (error) {
        console.error("Error marking attendance:", error);
        setTimeout(() => {
          alert("Failed to mark attendance. Please try again.");
        }, 300);
      }
    } else {
      // Show error message after modal is closed
      setTimeout(() => {
        alert("Invalid QR Code");
      }, 300);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      {/* HEADER */}
      <View style={[styles.headerCard, { backgroundColor: card }]}>
        <View style={styles.headerRow}>
          <Ionicons name="stats-chart" size={28} color="#4dabff" />
          <Text style={[styles.headerText, { color: text }]}>
            Today's Attendance 👀
          </Text>
        </View>

        <Text style={[styles.subText, { color: textMuted }]}>
          {classes} classes completed
        </Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${Math.min(classes * 10, 100)}%` },
            ]}
          />
        </View>

        <Text style={[styles.progressPercent, { color: "#4ade80" }]}>
          {Math.min(classes * 10, 100)}%
        </Text>
      </View>

      {/* STATS */}
      <View style={[styles.statsCard, { backgroundColor: card }]}>
        <Text style={[styles.statsTitle, { color: text }]}>
          Progress Stats
        </Text>

        <View style={styles.statItem}>
          <View style={[styles.iconBox, { backgroundColor: "#1e3a8a" }]}>
            <Ionicons name="time-outline" size={22} color="#60a5fa" />
          </View>
          <Text style={[styles.statLabel, { color: textMuted }]}>
            Total Classes
          </Text>
          <Text style={[styles.statValue, { color: text }]}>{classes}</Text>
        </View>

        <View style={styles.statItem}>
          <View style={[styles.iconBox, { backgroundColor: "#064e3b" }]}>
            <Ionicons name="checkmark-done-circle" size={22} color="#34d399" />
          </View>
          <Text style={[styles.statLabel, { color: textMuted }]}>
            Completed
          </Text>
          <Text style={[styles.statValue, { color: text }]}>{classes}</Text>
        </View>
      </View>

      {/* Floating Scan Button */}
      <TouchableOpacity
        style={styles.scanButton}
        onPress={() => setShowScanner(true)}
      >
        <Ionicons name="scan" size={32} color="white" />
      </TouchableOpacity>

      {/* SCANNER MODAL WITH BACK BUTTON ON TOP */}
      <Modal visible={showScanner} animationType="slide">
        <View style={{ flex: 1 }}>
          <BackButton onPress={() => setShowScanner(false)} />
          <QRScanner onScan={handleScan} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: "center",
  },

  headerCard: {
    width: "90%",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  headerText: { fontSize: 24, fontWeight: "700" },
  subText: { marginTop: 8, fontSize: 16 },

  progressBar: {
    width: "100%",
    height: 10,
    backgroundColor: "#1e293b",
    borderRadius: 10,
    marginTop: 12,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#4ade80" },

  progressPercent: { marginTop: 5, fontSize: 14, fontWeight: "600" },

  statsCard: {
    width: "90%",
    padding: 20,
    borderRadius: 20,
  },
  statsTitle: { fontSize: 22, fontWeight: "700", marginBottom: 15 },

  statItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  statLabel: { flex: 1, fontSize: 17 },
  statValue: { fontSize: 20, fontWeight: "700" },

  scanButton: {
    position: "absolute",
    bottom: 40,
    width: 70,
    height: 70,
    borderRadius: 40,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#3b82f6",
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 10,
  },
});
