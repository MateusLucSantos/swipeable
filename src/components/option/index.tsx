import { MaterialIcons } from "@expo/vector-icons";
import {
  ColorValue,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import { styles } from "./styles";

type Props = TouchableOpacityProps & {
  icon: keyof typeof MaterialIcons.glyphMap;
  backgroundColor: ColorValue;
};

export function Option({ icon, backgroundColor, ...rest }: Props) {
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor }]}
      activeOpacity={0.7}
    >
      <MaterialIcons name={icon} size={24} color="#fff" />
    </TouchableOpacity>
  );
}
