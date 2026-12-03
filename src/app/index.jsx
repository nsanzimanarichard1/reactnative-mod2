import { View, Text, StyleSheet , Pressable} from 'react-native'
import { Image } from 'expo-image'
import discountImage from '@/assets/images/myImage/images.jpg'
import { Link } from 'expo-router'

const App = () => {
  return (
    <View style={styles.container}>
      <Image
        source={discountImage}
        style={styles.image}
        contentFit="cover"
      />
      <Text style={styles.text}>TwungukaneApp</Text>

      <Link href="/contact" asChild>
        <Pressable style={styles.button} accessibilityRole="button">
          <Text style={styles.buttonText}>Contact</Text>
        </Pressable>
      </Link>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgb(244, 247, 249)',
    },
    image: {
        ...StyleSheet.absoluteFillObject,
    },

    text: {
        fontSize: 30,
        color: '#147971',
        fontWeight: 'bold',
    },

    button: {
      backgroundColor: '#dce3e8',
      color: '#fff',
      borderRadius: 5,
      padding: 5,
      height: 40,
      width: 100,
      textAlign: 'center',
      marginTop: 30,

    },
    buttonText: {
      color: '#17927f',
      fontWeight: 'bold',
      fontSize: 16,
      textAlign: 'center',
      padding: 5,

    },


})
