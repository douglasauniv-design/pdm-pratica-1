import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  content: {
    padding: 24,
    paddingBottom: 40,
    gap: 20,
  },
  notice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "rgba(22, 163, 74, 0.15)",
    borderWidth: 1,
    borderColor: "#16a34a",
    borderRadius: 10,
    padding: 12,
  },
  noticeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4ade80",
  },
  header: {
    alignItems: "center",
    gap: 6,
  },
  logo: {
    width: 96,
    height: 96,
    marginBottom: 6,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#f8fafc",
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
  },
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#334155",
    padding: 20,
    gap: 16,
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  switchTexts: {
    flex: 1,
    gap: 2,
  },
  switchLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#f8fafc",
  },
  switchHint: {
    fontSize: 12,
    color: "#94a3b8",
  },
});

export default styles;
