import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Switch, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getGlobalStats, incrementTotalClasses } from "../../lib/attendance";
import { useTheme } from "../../hooks/ThemeContext";

export default function AdminSettingsScreen() {
    const { dark, toggleDark } = useTheme();

    const [totalClassesHeld, setTotalClassesHeld] = useState(0);

    const background = dark ? "#0F1523" : "#FFFFFF";
    const card = dark ? "#1A2235" : "#F4F4F4";
    const text = dark ? "white" : "black";
    const textMuted = dark ? "#A3B4D5" : "#4A4A4A";

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        const stats = await getGlobalStats();
        setTotalClassesHeld(stats.totalClasses);
    };

    const handleIncrementClasses = async () => {
        const newTotal = await incrementTotalClasses();
        setTotalClassesHeld(newTotal);
    };

    return (
        <View style={[styles.container, { backgroundColor: background }]}>
            <Text style={[styles.header, { color: text }]}>Admin Settings</Text>

            {/* Class Management */}
            <View style={[styles.card, { backgroundColor: card }]}>
                <Text style={[styles.cardTitle, { color: textMuted }]}>
                    Class Management
                </Text>

                <View style={styles.statRow}>
                    <View style={[styles.statCard, { borderLeftColor: "#4A90E2", backgroundColor: dark ? "#141C2C" : "#E8ECF5" }]}>
                        <Ionicons name="book-outline" size={26} color="#4A90E2" />
                        <Text style={[styles.statValue, { color: text }]}>{totalClassesHeld}</Text>
                        <Text style={[styles.statLabel, { color: textMuted }]}>Total Classes</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.incrementButton}
                    onPress={handleIncrementClasses}
                >
                    <Ionicons name="add-circle" size={22} color="#4A90E2" />
                    <Text style={styles.incrementLabel}>Add New Class</Text>
                </TouchableOpacity>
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
        justifyContent: "flex-start",
        marginBottom: 15,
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

    incrementButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1e293b",
        padding: 15,
        borderRadius: 12,
        gap: 10,
    },
    incrementLabel: {
        color: "#4A90E2",
        fontSize: 16,
        fontWeight: "600",
    },

    toggleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 12,
    },
    toggleLeft: { flexDirection: "row", alignItems: "center" },
    toggleLabel: { marginLeft: 12, fontSize: 16 },
});
