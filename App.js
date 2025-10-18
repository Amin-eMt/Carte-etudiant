import { StatusBar } from 'expo-status-bar';
import { Image , StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Image
      source={require('./assets/emsi.png')}
      style = {styles.logo}
      resizeMode='contain'
      ></Image>
      <Text style = {styles.schoolName}> EMSI MAARIF</Text>
      <View style={styles.info}>
     <Text style={styles.label}>Nom : <Text
         style={styles.value}>ESSAJDI</Text></Text>
    <Text style={styles.label}>Prénom : <Text
          style={styles.value}>MOUAD</Text></Text>
     <Text style={styles.label}>Année universitaire : <Text
         style={styles.value}>2025 / 2026</Text></Text>
</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo : {
    height : 200,
    width : 200,
    flexDirection : 'row',
    justifyContent :  'space-around',
  },
  schoolName : {
    fontSize : 22,
    fontWeight : 'bold' , 
    color : '#1f2937',
    marginTop : 20 ,
    letterSpacing : 1 ,
  },
  info : {
    alignItems : 'flex-start' , 
    gap : 8 ,
  },
  label: {
    fontSize : 16 , 
    color : '#6b7280',
    fontWeight : '500' , 
  },
  value : {
    fontSize : 17 ,
    color : '#111827' ,
    fontWeight : 'bold',
  },
});