import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useLocation } from "../../context/location";

export default function Weekly() {
  const { location } = useLocation();
  const { width } = useWindowDimensions();

  const fontSize = width < 350 ? 18 : width < 500 ? 22 : 28;

  return (
    <View style={styles.container}>
      <Text
        style={[styles.text, { fontSize }]}
        numberOfLines={2}
        adjustsFontSizeToFit
      >
        {location ? `Weekly ${location}` : "Weekly"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  text: {
    fontWeight: "bold",
    textAlign: "center",
  },
});