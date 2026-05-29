import React from "react";
import { ScrollView, Text, Image, StyleSheet, View, TouchableOpacity, FlatList } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home(){

    const[menu, setMenu] = React.useState([]);

    React.useEffect(()=>{
        getMenu();
    },[]);

    const getMenu = async() =>{
        try{
        const response = await fetch(
            'https://raw.githubusercontent.com/Meta-Mobile-Developer-PC/Working-With-Data-API/main/capstone.json'
        );
        const json =await response.json();
        setMenu(json.menu)
        }catch(error){
            console.log(error);
        }
    };

    return(
            <FlatList 
            data={menu}
            ListHeaderComponent={
                <View  style={styles.container}>
                <View style={styles.header}>
                <Image source={require('../assets/little-lemon-logo.png')}
                                    style={styles.himg}/>
                <Text style={styles.htxt}>
                    LITTLE LEMON
                </Text>
            </View>
            <View style={styles.about}>
                    <Text style={styles.themell}>
                    Little Lemon
                    </Text>
                    <Text style={styles.themeloc}>
                    Chicago
                    </Text>
                <View style={styles.disc}>
                    <Text style={styles.disctxt}>
                        We are a family owned
                         Mediterranean restaurant,
                          foucsed on traditional recipies 
                          serves with a modern twist.
                    </Text>
                            <Image source={require('../assets/littlelemonlogonet.png')}
                                    style={styles.discimg}/>
                </View>
            </View>

                <Text style={styles.ofd}>
                    ORDER FOR DELIVERY
                </Text>

            <View style={styles.btns}>
                <TouchableOpacity style={styles.btnslook}>
                    <Text style={styles.btntxt}>
                        Starters
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btnslook}>
                    <Text style={styles.btntxt}>
                        Mains
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btnslook}>
                    <Text style={styles.btntxt}>
                        Desserts
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btnslook}>
                    <Text style={styles.btntxt}>
                        Drinks
                    </Text>
                </TouchableOpacity>
            </View>
            </View>
            }
            renderItem={({item}) => (
                <View style={styles.card}>
                    <View style={styles.left}>
                        <Text style={styles.title}>
                            {item.name}
                        </Text>
                        <Text style={styles.descmenu}>
                            {item.description}
                        </Text>
                        <Text style={styles.pricemenu}>
                            ${item.price}
                        </Text>
                    </View>
                </View>
            )
            }/>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:10
    },
    header:{
        flexDirection:'row',
        alignSelf:'center'
    },
    htxt:{
        fontsize:25,
        textAlign:'center',
        alignSelf:'center'
    },
    himg:{
        resizeMode:'contain',
        width:30,
        height:30,
    },
    themell:{
        fontSize:25,
        color:'#495E57',
        marginLeft:5,
        marginTop:5
    },
    themeloc:{
        fontSize:17,
        marginLeft:5
    },
     disctxt:{
        fontSize:13,
        color:'#EDEFEE',
        lineHeight:24,
        width:'55%',
        marginLeft:5
     },
     about:{
        marginTop:30,
        backgroundColor:'#F4CE14'
     },
     disc:{
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between'
         },
     discimg:{
        width:130,
        height:130,
        borderRadius:10,
        marginRight:10,
        marginBottom:10
     },
     ofd:{
        fontSize:20,
        fontWeight:'bold',
        marginBottom:17,
        marginTop:10
     },
     btns:{
        flexDirection:'row',
        justifyContent:'space-between'
     },
     btnslook:{
        borderWidth:1,
        borderRadius:10,
        padding:10
         },
     btntxt:{
        fontSize:15,
        color:'blacks',
     },
     card:{
        marginLeft:12
     },
     left:{
        flex:1,
        marginRight:12
     },
     descmenu:{
        fontSize:16,
        color:'#555',
        marginVertical:8
     },
     pricemenu:{
        fontSize:18,
        fontWeight:'600'
     },
     title:{
        fontSize:22,
        fontWeight:'bold',
        marginTop:5
     }
})