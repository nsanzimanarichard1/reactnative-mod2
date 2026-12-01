import { View, Text, StyleSheet } from 'react-native'
import { Image } from 'expo-image'
import discountImage from '@/assets/images/myImage/images.jpg'

const App = () => {
  return (
    <View style={styles.container}>
      <Image
        source={discountImage}
        style={styles.image}
        contentFit="cover"
      />
      <Text style={styles.text}>TwungukaneApp</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#54b3f2',
    },
    image: {
        ...StyleSheet.absoluteFillObject,
    },

    text: {
        fontSize: 30,
        color: '#f2f0f9',
        fontWeight: 'bold',
    },
})
