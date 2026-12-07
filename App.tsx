import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import PetRegisterScreen from "./screens/PetRegisterScreen";

export default function App() {
  return (
    // O SafeAreaProvider mede as áreas seguras do aparelho para o SafeAreaView da tela
    <SafeAreaProvider>
      <StatusBar style="light" />
      <PetRegisterScreen />
    </SafeAreaProvider>
  );
}
