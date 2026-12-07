import { Pressable, PressableProps, Text } from "react-native";
import styles from "./styles";

// Todas as props do Pressable, mais o texto do botão
type FormButtonProps = PressableProps & {
  title: string;
};

export default function FormButton({ title, disabled, ...rest }: FormButtonProps) {
  return (
    <Pressable
      // Leitores de tela anunciam o componente como botão
      accessibilityRole="button"
      {...rest}
      disabled={disabled}
      // O visual muda quando o botão está pressionado ou bloqueado
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        disabled && styles.buttonDisabled,
      ]}
    >
      <Text style={[styles.text, disabled && styles.textDisabled]}>{title}</Text>
    </Pressable>
  );
}
