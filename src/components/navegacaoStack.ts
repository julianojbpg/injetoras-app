// hooks/useNavegacao.ts
import { useNavigation } from "@react-navigation/native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { RootStackParamList } from "../../types"

export default function useNavegacao() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

  const navegarPara = (rota: keyof RootStackParamList) => {
    navigation.navigate(rota)
  }
  return { navegarPara }
}
