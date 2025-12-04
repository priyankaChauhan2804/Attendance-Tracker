import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../hooks/ThemeContext";
import QRGenerator from "../../components/QRGenerator";
import BackButton from "../../components/BackButton";

export default function AdminDashboardScreen() {
    const { dark } = useTheme();
    const [showQR, setShowQR] = useState(false);

    const bg = dark ? "#0f172a" : "#FFFFFF";
    const card = dark ? "rgba(30,41,59,0.7)" : "#F3F4F6";
    const text = dark ? "white" : "black";
    const textMuted = dark ? "#cbd5e1" : "#444";

    return (
        <View style={[styles.container, { backgroundColor: bg }]}>
            {/* HEADER */}
            <View style={[styles.headerCard, { backgroundColor: card }]}>
                <View style={styles.headerRow}>
                    <Ionicons name="shield-checkmark" size={28} color="#4dabff" />
                    <Text style={[styles.headerText, { color: text }]}>
                        Admin Dashboard 👨‍💼
                    </Text>
                </View>

                <Text style={[styles.subText, { color: textMuted }]}>
                    Manage attendance sessions
                </Text>
            </View>

            {/* STATS */}
            <View style={[styles.statsCard, { backgroundColor: card }]}>
                <Text style={[styles.statsTitle, { color: text }]}>
                    Quick Actions
                </Text>

                <View style={styles.statItem}>
                    <View style={[styles.iconBox, { backgroundColor: "#1e3a8a" }]}>
                        <Ionicons name="qr-code" size={22} color="#60a5fa" />
                    </View>
                    <Text style={[styles.statLabel, { color: textMuted }]}>
                        Generate QR Code
                    </Text>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => setShowQR(true)}
                    >
                        <Ionicons name="add-circle" size={24} color="#4ade80" />
                    </TouchableOpacity>
                </View>

                <View style={styles.statItem}>
                    <View style={[styles.iconBox, { backgroundColor: "#064e3b" }]}>
                        <Ionicons name="people" size={22} color="#34d399" />
                    </View>
                    <Text style={[styles.statLabel, { color: textMuted }]}>
                        View All Students
                    </Text>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="chevron-forward" size={24} color={textMuted} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* QR CODE MODAL */}
            <Modal visible={showQR} animationType="slide">
                <View style={[styles.modalContainer, { backgroundColor: bg }]}>
                    <BackButton onPress={() => setShowQR(false)} />

                    <View style={styles.qrContent}>
                        <Text style={[styles.qrTitle, { color: text }]}>
                            Scan to Mark Attendance
                        </Text>
                        <Text style={[styles.qrSubtitle, { color: textMuted }]}>
                            Students can scan this QR code
                        </Text>

                        <View style={styles.qrWrapper}>
                            <QRGenerator value="ATTENDANCE_MARK" size={250} />
                        </View>

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setShowQR(false)}
                        >
                            <Text style={styles.closeButtonText}>Close</Text>
                        </TouchableOpacity>
                    </View>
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
    actionButton: {
        padding: 5,
    },

    modalContainer: {
        flex: 1,
    },
    qrContent: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    qrTitle: {
        fontSize: 24,
        fontWeight: "700",
        marginBottom: 8,
    },
    qrSubtitle: {
        fontSize: 16,
        marginBottom: 30,
    },
    qrWrapper: {
        backgroundColor: "white",
        padding: 20,
        borderRadius: 20,
        marginBottom: 30,
    },
    closeButton: {
        backgroundColor: "#3b82f6",
        paddingHorizontal: 40,
        paddingVertical: 15,
        borderRadius: 12,
    },
    closeButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
});
