import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#16a34a",
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  buttonPressed: {
    backgroundColor: "#15803d",
  },
  buttonDisabled: {
    backgroundColor: "#334155",
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#f8fafc",
  },
  textDisabled: {
    color: "#64748b",
  },
});

export default styles;
