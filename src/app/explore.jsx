import { Pressable, StyleSheet, Text, View } from 'react-native'

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>visit</Text>
      <Pressable accessibilityRole="button" style={styles.button}>
        <Text style={styles.buttonText}>Explore</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 50,
    color: '#222',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#54b3f2',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 18,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
})
