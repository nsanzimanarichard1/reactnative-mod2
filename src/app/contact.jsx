import { StyleSheet, Text, View } from 'react-native'

const Contact = () => {
  return (
    <View style={styles.container}>
       <Text style={styles.text}>Contact Message</Text>
       <Text style={styles.text}>Get in touch with us!</Text>
      <Text style={styles.text}>Phone: 123-456-7890</Text>
      <Text style={styles.text}>Email: info@twungukane.com</Text>
    </View>
  )
}

export default Contact

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#235d5d',

  },
  text:{
    color: '#dae8f1',
    fontSize: 20,
    fontWeight: 'bold',
    padding: 10,
    
    
    

  }
})
