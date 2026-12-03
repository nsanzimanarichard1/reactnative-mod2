import { StyleSheet, Text, View } from 'react-native'
import {Link} from 'expo-router'


const contact = () => {
  return (
    <View style={styles.container}>
       <Text style={styles.text}>Contact Message</Text>
       <Text style={styles.text}>Get in touch with us!</Text>
      <Text style={styles.text}>Phone: 123-456-7890</Text>
      <Text style={styles.text}>Email: info@twungukane.com</Text>
    </View>
  )
}

export default contact

const styles = StyleSheet.create({
  container: {
    flex: 1,
    textAlign: 'center',
    flexDirection: 'column',
    marginTop: 50,
    sccreen: "full",

  },
  text:{
    color: '#dae8f1',
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Arial',

  }
})