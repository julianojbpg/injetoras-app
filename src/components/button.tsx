import { Pressable, PressableProps, StyleSheet, Text } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';

interface Props extends PressableProps {
  title: string;
  color?: string; // Cor opcional para o botão
}

export function ButtonCustom({ title, color = '#1E88E5', ...rest }: Props) {
  return (
    <Pressable style={[styles.button, { backgroundColor: color }]} {...rest}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    minWidth:80,
    // Apenas estilos de View aqui!
  },
  text: {
    color: '#fff',
    fontSize: 18,
  },
});
