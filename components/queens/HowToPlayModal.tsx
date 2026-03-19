import React from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface HowToPlayModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function HowToPlayModal({
  visible,
  onClose,
}: HowToPlayModalProps) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <ScrollView style={styles.scrollView}>
            <Text style={styles.title}>How to Play Queens</Text>

            <Text style={styles.sectionTitle}>Objective</Text>
            <Text style={styles.text}>
              Place 8 queens on the board so that no two queens attack each
              other.
            </Text>

            <Text style={styles.sectionTitle}>Rules</Text>
            <Text style={styles.text}>
              • Place exactly one queen in each row{"\n"}• Place exactly one
              queen in each column{"\n"}• No two queens can be immediate
              diagonal neighbors{"\n"}• Place exactly one queen in each colored
              region
            </Text>

            <Text style={styles.sectionTitle}>Immediate Diagonals</Text>
            <Text style={styles.text}>
              If a queen is at position C4, you cannot place another queen at:
              {"\n"}• B3, B5, D3, or D5 (one step diagonally){"\n"}• But other
              diagonal positions are allowed
            </Text>

            <Text style={styles.sectionTitle}>Controls</Text>
            <Text style={styles.text}>
              Tap a cell to cycle through states:{"\n"}
              1. First tap → Place X (note: "can't place here"){"\n"}
              2. Second tap → Place Queen (if valid){"\n"}
              3. Third tap → Clear to empty
            </Text>

            <Text style={styles.text}>
              The X marker is just a note for yourself - it doesn't affect the
              game rules.
            </Text>

            <Text style={styles.sectionTitle}>Visual Hints</Text>
            <Text style={styles.text}>
              • Blocked cells appear dimmed{"\n"}• Rows and columns with queens
              are highlighted{"\n"}• Each colored region must contain exactly
              one queen
            </Text>
          </ScrollView>

          <Pressable style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Got It!</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 24,
    maxWidth: 500,
    width: "100%",
    maxHeight: "80%",
  },
  scrollView: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
    color: "#1a1a1a",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
    color: "#333",
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    color: "#555",
    marginBottom: 8,
  },
  closeButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
