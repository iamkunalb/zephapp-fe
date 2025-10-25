import { useAuth } from "@/context/AuthContext";
import { router } from "expo-router";
import React, { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function ProfileOnboarding() {
  const { user, profile } = useAuth();
  const [name, setName] = useState(profile?.name ?? "");
  const [age, setAge] = useState(profile?.age ? String(profile.age) : "");

  const save = async () => {
    router.push("/(tabs)");
    // try {
    //   if (!user) throw new Error("Not signed in");
    //   if (!name.trim()) throw new Error("Please enter your name");
    //   const ageNum = Number(age);
    //   if (!age || Number.isNaN(ageNum) || ageNum < 13 || ageNum > 120) {
    //     throw new Error("Please enter a valid age");
    //   }

    //   const ref = doc(db, "users", user.uid);
    //   await setDoc(
    //     ref,
    //     {
    //       uid: user.uid,
    //       name: name.trim(),
    //       age: ageNum,
    //       profileComplete: true,
    //       updatedAt: serverTimestamp(),
    //     },
    //     { merge: true }
    //   );
    //   // the root Gate will detect profileComplete and route to (tabs)
    // } catch (e: any) {
    //   Alert.alert("Could not save", e?.message ?? "Unknown error");
    // }
  };

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 8 }}>
        Tell us about you
      </Text>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, borderRadius: 8, padding: 12 }}
      />

      <TextInput
        placeholder="Age"
        keyboardType="number-pad"
        value={age}
        onChangeText={setAge}
        style={{ borderWidth: 1, borderRadius: 8, padding: 12 }}
      />

      <Button title="Continue" onPress={save} />
    </View>
  );
}