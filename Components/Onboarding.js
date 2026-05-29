import React from "react";
import {Text, View, Pressable, TextInput, StyleSheet, Image} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Onboarding({ navigation }){

    const[FullName, OnchangeFullName] = React.useState('')
    const[Email, OnchangeEmail]=React.useState('')

    const CompleteOnboarding = async() => {
        try{
            await AsyncStorage.setItem("FullName", FullName);
            await AsyncStorage.setItem("Email", Email);
            await AsyncStorage.setItem("OnboardingComplete", "true")
    }catch(error){
        console.log(error);
    }
}
    return(
        <View style={styles.header}>
            <Image source={require('../assets/littlelemonlogonet.png')}
            style={styles.logo}/>
            <Text style={styles.headerText}>
                Little Lemon
            </Text>
            
            <Text style={styles.intro}>
                Let us get to know you!
            </Text>
            <Text style={styles.label}>
                Full Name
            </Text>
            <TextInput
            style={styles.input}
            onChangeText={OnchangeFirstName}
            placeholder="Full Name"
            value={FirstName}
            />
            <Text style={styles.label}>
                Email
            </Text>
            <TextInput
            style={styles.input}
            onChangeText={OnchangeEmail}
            placeholder="Email"
            value={Email}
            />
            <Pressable style={[styles.button, (!FullName || !Email) && styles.buttonDisabled]} disabled={!FullName || !Email} onPress={CompleteOnboarding}>
                <Text style={styles.btext}>
                    Next
                </Text>
            </Pressable>
        </View>
    )
}
const styles=StyleSheet.create({
    header:{
        flex:1,
        paddingTop:40,
        alignItems:'center',
        backgroundColor:'#EDEFEE',
    },
    headerText:{
        fontSize:24,
        color:'#495E57'
    },
    logo:{
        width:150,
        height:50,
        resizeMode:'contain',
        marginBottom:8
    },
    intro:{
        fontSize:25,
        marginBottom:60,
        marginLeft:50,
        alignSelf:"flex-start",
        marginTop:50,
        color:'#495E57'
    },
    label:{
        fontSize:18,
        marginBottom:8,
        textAlign:'center',
        color:'#495E57'
    },
    input:{
        width:'80%',
        height:50,
        borderWidth:1,
        borderColor:'#495E57',
        borderRadius:8,
        backgroundColor:'white',
        marginBottom:20,
        paddingHorizontal:12
    },
    button:{
        backgroundColor:'#F4CE14',
        paddingVertical:12,
        paddingHorizontal:50,
        borderRadius:8,
        marginTop:145,
        alignSelf:'flex-end',
        marginRight:10
    },
    btext:{
        fontSize:15,
        fontWeight:'bold'
    },
    buttonDisabled:{
        backgroundColor:'gray'
    }
})