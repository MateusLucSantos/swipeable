import { FlatList, View } from "react-native";
import Swipeable, {
  SwipeableMethods,
} from "react-native-gesture-handler/ReanimatedSwipeable";

import { styles } from "./styles";
import { contacts } from "../../utils/contacts";
import { Option } from "../../components/option";
import { Card } from "../../components/card";
import { useRef } from "react";

export function Home() {
  const openSwipeableRef = useRef<SwipeableMethods | null>(null);

  function handleSwipeableOpen(
    direction: "left" | "right",
    current: SwipeableMethods | null,
  ) {
    if (direction === "right") {
      console.warn("Delete action triggered");
    }

    if (openSwipeableRef.current) {
      openSwipeableRef.current.close();
    }
    openSwipeableRef.current = current;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          let current: SwipeableMethods | null = null;
          return (
            <Swipeable
              ref={(swipeable) => (current = swipeable)}
              containerStyle={styles.swipeableContainer} // Apply borderRadius to Swipeable container
              overshootRight={false} // Remove overshoot effect
              onSwipeableWillOpen={(
                direction, // Notify when swipeable is opened
              ) => handleSwipeableOpen(direction, current)}
              renderRightActions={() => (
                <View style={styles.rightAction}>
                  <Option icon="open-in-new" backgroundColor="#00b960" />
                  <Option icon="close" backgroundColor="#3e68d7" />
                </View>
              )}
              renderLeftActions={() => (
                <View style={styles.leftAction}>
                  <Option icon="delete" backgroundColor="#e83d55" />
                </View>
              )}
            >
              <Card name={item.name} email={item.email} />
            </Swipeable>
          );
        }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
