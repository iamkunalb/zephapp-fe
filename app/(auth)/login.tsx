import BackButton from '@/components/BackButton'
import Input from '@/components/Input'
import { colors, spacingX, spacingY } from '@/constants/theme'
import { auth } from '@/firebaseConfig'
import { router } from 'expo-router'
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import * as Icons from "phosphor-react-native"
import React, { useState } from 'react'
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleLoginTry = async () => {
        if (!email.trim() || !password.trim()) {
            Alert.alert('Error', 'Please enter both email and password');
            return;
        }

        setIsLoading(true);
        try {
            console.log('Attempting login with:', email);
            await signInWithEmailAndPassword(auth, email.trim(), password);
            // router.replace('/(tabs)')
            console.log('Login successful');
            // AuthContext will automatically handle the redirect to (tabs)
        } catch (err: any) {
            console.error('Login error:', err);
            Alert.alert('Error', err.message);
        } finally {
            setIsLoading(false);
        }
    }

    const handleSubmit = async () => {
        setIsLoading(true)
        try {
            // Your login logic will go here
            // await login(emailRef.current, passwordRef.current);
            // await new Promise(resolve => setTimeout(resolve, 2000)) // Simulated delay, remove this in production
            // router.replace('/(tabs)')
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleGoogleLogin = async () => {
      // console.log('Google login')
      const provider = new GoogleAuthProvider();
      signInWithPopup(auth, provider)
        .then((result) => {
          console.log(result);
        })
        .catch((error) => {
          console.log(error);
        });
    }

    const handleAppleLogin = async () => {
        console.log('Apple login')
    }

  return (
    <SafeAreaView style={{flex:1, backgroundColor:colors.white}}>
      <KeyboardAvoidingView 
        style={{flex: 1}} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        
          <View style={styles.container}>
              <BackButton iconSize={12}/>

              <View style={{gap:5, marginTop:spacingY._20}}>
                  <Text style={{color:colors.black, fontSize:28, fontWeight:'800'}}>Hey,</Text>
                  <Text style={{color:colors.black, fontSize:28, fontWeight:'800'}}>Welcome Back</Text>
              </View>

              <View style={styles.form}>
                  <Text style={{color:colors.black, fontSize:16}}>Login now to access your companion</Text>
                  <Input placeholder='Enter you email' color={colors.black} onChangeText={(value: React.SetStateAction<string>) => setEmail(value)} icon={<Icons.At size={24} color={colors.black} weight='fill'/>}/>
                  <Input placeholder='Enter you password' color={colors.black} onChangeText={(value: React.SetStateAction<string>) => setPassword(value)} secureTextEntry={true} icon={<Icons.Lock size={24} color={colors.black} weight='fill'/>}/>

                  <Text style={{alignSelf:'flex-end', color:colors.black, fontWeight:'600'}}>Forgot Password?</Text>

                  <TouchableOpacity onPress={handleLoginTry} style={styles.button} disabled={isLoading}>
                      {isLoading ? (
                          <ActivityIndicator color={colors.black} />
                      ) : (
                          <Text style={{color:colors.white, fontSize:18, fontWeight:'bold'}}>Login</Text>
                      )}
                  </TouchableOpacity>
              </View>

              <View style={styles.or}>
                <View style={styles.orline}/>
                <Text style={{color:colors.black, fontSize:14}}>Or</Text>
                <View style={styles.orline}/>
                {/* <Text style={{color:colors.white, fontSize:14}}>Or</Text> */}
              </View>




              <View style={styles.socials}>
                  <TouchableOpacity onPress={handleGoogleLogin} style={styles.socialsbutton} disabled={isLoading}>
                    <Icons.GoogleLogoIcon size={24} color={colors.black} weight='bold'/>
                    <Text style={{color:colors.black, fontSize:18, fontWeight:'bold'}}>Google</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleAppleLogin} style={styles.socialsbutton} disabled={isLoading}>
                    <Icons.AppleLogoIcon size={24} color={colors.black} weight='fill'/>
                    <Text style={{color:colors.black, fontSize:18, fontWeight:'bold'}}>Apple</Text>
                  </TouchableOpacity>
              </View>




              <View style={styles.footer}>
                  <Text style={{color:colors.black, fontSize:14}}>Don't have an account?</Text>
                  <Pressable onPress={() => router.push('/register')}>
                      <Text style={styles.footerText}>
                          Sign Up
                      </Text>
                  </Pressable>
                  {/* <AppKitButton/> */}
              </View>
          </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default Login

const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor:colors.white,
        gap:spacingY._15,
        paddingHorizontal:spacingX._20
    },
    form:{
        gap: spacingY._10
    },
    button: {
        backgroundColor:colors.black,
        padding:spacingY._9,
        alignItems:'center',
        borderRadius:12,
        width:'100%',
    },
    socialsbutton: {
        backgroundColor:colors.neutral100,
        borderWidth:1,
        borderColor:colors.neutral300,
        padding:spacingY._9,
        alignItems:'center',
        borderRadius:12,
        width:'50%',
        flexDirection:'row',
        gap:15,
        justifyContent:'center',
    },
    footer:{
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center',
        gap:5,
        width:'100%',
    },
    socials:{
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center',
        gap:20,
        width:'100%',
        paddingHorizontal:spacingX._10,
        marginBottom:spacingY._10,
    },
    footerText:{
        textAlign:'center',
        color:colors.primary,
        fontSize:14,
        fontWeight:'700'
    },
    or:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        gap:10,
        width:'100%',
        // marginVertical:spacingY._10,
    },
    orline:{
        flex:1,
        height:1,
        backgroundColor:colors.neutral300,
    }
})