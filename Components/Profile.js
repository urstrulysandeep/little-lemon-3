import React from 'react';
import {Text, View, Image, Pressable, StyleSheet, TextInput, ScrollView, TouchableOpacity} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Checkbox from 'expo-checkbox';
import { Ionicons } from '@expo/vector-icons';

export default function Profile(){

const[FullName, setFullName] = React.useState('')
const[Email, setEmail] = React.useState('')
const[PhoneNo, setPhoneNo] = React.useState('')

const[orderStatus, setOrderStatus] = React.useState('')
const[PasswordChanges, setPasswordChanges] = React.useState('')
const[SpecialOffers, setSpecialOffers] = React.useState('')
const[NewsLetter, setNewsLetter] = React.useState('')

React.useEffect(()=>{
    const loadUserData = async() =>{
        try{
            const storedFullName = await AsyncStorage.getItem("FullName");
            const storedEmail = await AsyncStorage.getItem("Email");

            if(storedFullName){
                setFullName(storedFullName)
            }
            if(storedEmail){
                setEmail(storedEmail)
            }
        }catch(error){
            console.log(error);
        }
    };
    loadUserData();
},[])
    return(
        <ScrollView style={styles.container}>

             <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#495E57" />
        </TouchableOpacity>

        <View style={styles.logoRow}>
          <Image
            source={require("../assets/little-lemon-logo.png")}
            style={styles.logo}
          />
          <Text style={styles.logotxt}>LITTLE LEMON</Text>
        </View>

        <Image
          source={require("../assets/littlelemonlogonet.png")}
          style={styles.smallAvatar}
        />
        </View>

            <Text style={styles.mainheading}>
                Personal Information
            </Text>
            <Text style={styles.sidetxt}>
                Avatar
            </Text>

            <View style={styles.avatarRow}>
        <Image
          source={require("../assets/littlelemonlogonet.png")}
          style={styles.avatar}
        />
            <TouchableOpacity style={styles.changeB}>
                <Text style={styles.btxt}>Change</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.removeB}>
                <Text style={styles.btxt}>Remove</Text>
            </TouchableOpacity>
        </View>

            <Text style={styles.sidetxt}>
                Full Name
            </Text>
            <TextInput style={styles.txtinput}
             onChangeText={setFullName}
             value={FullName}
             placeholder='FullName'
             />
            <Text style={styles.sidetxt}>
                Email
            </Text>
            <TextInput style={styles.txtinput}
             onChangeText={setEmail}
             value={Email}
             placeholder='Email'
             />
            <Text style={styles.sidetxt}>
                Phone Number
            </Text>
            <TextInput style={styles.txtinput}
             onChangeText={setPhoneNo}
             value={PhoneNo}
             placeholder='Phone Number'
            />
            <Text style={styles.mainheading}>
                Email notifications
            </Text>
        <View style={styles.checkRow}>
            <Checkbox value={orderStatus} onValueChange={setOrderStatus} />
                <Text style={styles.checkText}>Order status</Text>
        </View>

        <View style={styles.checkRow}>
            <Checkbox
                 value={PasswordChanges}
                 onValueChange={setPasswordChanges}
        />
            <Text style={styles.checkText}>Password changes</Text>
        </View>

        <View style={styles.checkRow}>
            <Checkbox value={SpecialOffers} onValueChange={setSpecialOffers} />
            <Text style={styles.checkText}>Special offers</Text>
        </View>

        <View style={styles.checkRow}>
            <Checkbox value={NewsLetter} onValueChange={setNewsLetter} />
            <Text style={styles.checkText}>Newsletter</Text>
        </View>

        <TouchableOpacity style={styles.logoutB}>
        <Text style={styles.logoutTxt}>Log out</Text>
      </TouchableOpacity>

            <View style={styles.bottomB}>
        <TouchableOpacity style={styles.discardB}>
          <Text style={styles.removeText}>Discard changes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveB}>
          <Text style={styles.changeText}>Save changes</Text>
        </TouchableOpacity>
      </View>

        </ScrollView>
    )
}
const styles = StyleSheet.create ({
    container:{
      flex:1,
      padding:20  
    },
    header:{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 25,
    },
    mainheading:{
        fontSize:25,
        fontWeight:'bold',
        marginBottom:1,
        marginTop:1,
        marginLeft:20
    },
    sidetxt:{
        fontSize:10,
        marginTop:'10',
        textAlign:'center',
    },
    changeB:{
        backgroundColor: "#495E57",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    marginRight: 10,
    },
    removeB:{
        borderWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    },
    txtinput:{
        borderRadius:10,
        borderWidth:1.5,
        borderColor:'#495E57',
        width:'80%',
        alignSelf:'center'
    },
    btxt:{
        fontWeight:'bold'
    },
    checkRow:{
        flexDirection:'row',
        alignItems:'center',
        marginBottom:12,
        marginLeft:25,
        marginTop:10
    },
    checkText:{
        marginLeft:10,
        fontWeight:'450'
    },
    logoutB:{
        backgroundColor:'#F4CE14',
        padding:10,
        borderRadius:10,
        marginTop:15,
        alignItems:'center',
        marginHorizontal:20
    },
    logoutTxt:{
        fontWeight:'bold',
        fontSize:16
    },
    saveB:{
        backgroundColor: "#495E57",
        padding: 14,
        borderRadius: 10,
        width: "45%",
        alignItems: "center",
    },
    bottomB:{
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 20
    },
    discardB:{
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 14,
        borderRadius: 10,
        width: "45%",
        alignItems: "center",
    },
    logoRow:{
        flexDirection: "row",
        alignItems: "center",
    },
    logo:{
        width: 35,
        height: 35,
        resizeMode: "contain",
    },
    smallAvatar:{
        width: 46,
        height: 42,
        borderRadius: 1,
        resizeMode:'contain'
    },
    logotxt:{
        fontWeight: "bold",
        marginLeft: 8,
        fontSize: 16
    },
    avatar:{
        width: 70,
        height: 70,
        borderRadius: 35,
        marginRight: 12,
    },
    avatarRow:{
        flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    }
})