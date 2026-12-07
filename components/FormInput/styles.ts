import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#cbd5e1",
  },
  input: {
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#f8fafc",
  },
  inputError: {
    borderColor: "#f87171",
  },
  error: {
    fontSize: 12,
    color: "#f87171",
  },
});

export default styles;
