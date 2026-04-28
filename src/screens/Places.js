import { Alert, FlatList, View } from "react-native";
import { useSelector } from "react-redux";
import Place from "../components/places/Place";
export default function Places(props) {
  const places = useSelector((state) => state.places.places);

  if (props.route.params?.fromLogo) {
    Alert.alert("Félicitaion", "You came from the Logo!");
  }
  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <FlatList
        data={places}
        keyExtractor={(item) => item.id.toString()}
        renderItem={(itemData) => <Place place={itemData.item} />}
      />
    </View>
  );
}
