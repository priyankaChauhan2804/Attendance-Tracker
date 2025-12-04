import React from "react";
import { View, StyleSheet } from "react-native";
import QRCode from "react-native-qrcode-svg";

interface QRGeneratorProps {
    value: string;
    size?: number;
}

export default function QRGenerator({ value, size = 200 }: QRGeneratorProps) {
    return (
        <View style={styles.container}>
            <QRCode value={value} size={size} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
});
