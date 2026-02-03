import { View, Text, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Link } from "expo-router";

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      <Text>woooow holy shet</Text>

      <Link
        href={{
          pathname: "/Cat",
          //   params: {yu ch bhgu eniig unshsan n gomo},
        }}
      >
        <Text style={styles.link}>Go to Cat</Text>
      </Link>

      <Link
        href={{
          pathname: "/Sub",
        //   params: { cid: 1, sid: 2 },
        }}
      >
        <Text style={styles.link}>Go to Sub </Text>
      </Link>
      <Link href={{
        pathname:"/Item",
        // params : {cid:1,sid:1,iid:1},

      }}>
        <Text style={styles.link}>Go to Item </Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  link: {
    marginTop: 12,
    color: "blue",
    fontSize: 18,
  },
});
