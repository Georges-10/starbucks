import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useDispatch } from "react-redux";
import * as placesActions from "../../store/actions/places";

export default function Place({ place }) {
  const dispatch = useDispatch();
  return (
    <Pressable
      onPress={() => dispatch(placesActions.removePlace(place.id))}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View style={styles.card}>
        {/* Image hero */}
        <View style={styles.imageContainer}>
          <Image
            source={place.store}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay} />
          <View style={styles.countryBadge}>
            <Text style={styles.countryText}>{place.country}</Text>
          </View>
        </View>

        {/* Barre d'accent */}
        <View style={styles.accent} />

        {/* Corps */}
        <View style={styles.body}>
          <View style={styles.iconBadge}>
            <Text style={styles.iconText}>☕</Text>
          </View>
          <View style={styles.info}>
            <View style={styles.row}>
              <Text style={styles.labelKey}>Adresse </Text>
              <Text
                style={styles.labelValue}
                numberOfLines={1}
              >
                {place.location}
              </Text>
            </View>
            <View style={styles.rowDivider} />
            <Pressable
              style={styles.row}
              onPress={() =>
                Linking.openURL(`tel:${place.phoneNumber}`)
              }
            >
              <Text style={styles.labelKey}>Tél </Text>
              <Text style={styles.labelValue}>
                {place.phoneNumber}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E3932",
    borderRadius: 20,
    marginHorizontal: 16,
    marginVertical: 10,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  imageContainer: {
    height: 180,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(30, 57, 50, 0.35)",
  },
  countryBadge: {
    position: "absolute",
    bottom: 12,
    left: 14,
    backgroundColor: "rgba(0, 168, 98, 0.85)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  countryText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  accent: {
    height: 3,
    backgroundColor: "#00A862",
  },
  body: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  iconBadge: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#00A862",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  iconText: {
    fontSize: 22,
  },
  info: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    paddingVertical: 3,
  },
  rowDivider: {
    height: 1,
    backgroundColor: "#00A862",
    opacity: 0.3,
    marginVertical: 4,
  },
  labelKey: {
    color: "#CBA258",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  labelValue: {
    color: "#D4E9E2",
    fontSize: 13,
    flexShrink: 1,
  },
});
