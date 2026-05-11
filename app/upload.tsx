import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Image,ScrollView,StyleSheet,Text,TextInput,TouchableOpacity,View,} from "react-native";
import { useUserCards } from "../context/UserCardsContext";

const TYPES = ["Fire", "Water", "Grass", "Electric", "Psychic", "Normal"];
const RARITIES = ["Common", "Rare", "Ultra Rare"];

export default function UploadScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [selectedType, setSelectedType] = useState(TYPES[0]);
  const [selectedRarity, setSelectedRarity] = useState(RARITIES[0]);
  const [description, setDescription] = useState("");
  const [facing, setFacing] = useState<"front" | "back">("back");
  const cameraRef = useRef<CameraView>(null);
  const { addUserCard } = useUserCards();
  const router = useRouter();

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });
    if (photo) setPhotoUri(photo.uri);
  };

  const retake = () => setPhotoUri(null);

  const submit = () => {
    if (!photoUri || !name.trim() || !price.trim()) return;
    addUserCard({
      id: `user-${Date.now()}`,
      name: name.trim(),
      pokemonType: selectedType,
      rarity: selectedRarity,
      price: parseFloat(price) || 0,
      image: photoUri,
      inStock: true,
      description: description.trim() || "User uploaded card.",
    });
    router.push("/products");
  };

  if (!permission) {
    return <View style={styles.center} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permissionText}>
          Camera access is needed to photograph your card.
        </Text>
        <TouchableOpacity style={styles.btn} onPress={requestPermission}>
          <Text style={styles.btnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!photoUri) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView ref={cameraRef} style={styles.camera} facing={facing} />  
        <View style={styles.cameraOverlay}>
          <Text style={styles.cameraHint}>Point camera at your card</Text>
          <View style={styles.cameraControls}>
            <TouchableOpacity
              style={styles.flipBtn}
              onPress={() => setFacing((f) => (f === "back" ? "front" : "back"))}
            >
              <Ionicons name="camera-reverse-outline" size={28} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.captureBtn} onPress={takePhoto}>
              <View style={styles.captureInner} />
            </TouchableOpacity>
            <View style={{ width: 52 }} />
          </View>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.form} contentContainerStyle={styles.formContent}>
      <Image source={{ uri: photoUri }} style={styles.preview} />
      <TouchableOpacity style={styles.retakeBtn} onPress={retake}>
        <Text style={styles.retakeBtnText}>Retake Photo</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Card Name *</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="e.g. Charizard"
      />

      <Text style={styles.label}>Price ($) *</Text>
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        placeholder="e.g. 50"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Type</Text>
      <View style={styles.pills}>
        {TYPES.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.pill, selectedType === t && styles.pillActive]}
            onPress={() => setSelectedType(t)}
          >
            <Text
              style={[
                styles.pillText,
                selectedType === t && styles.pillTextActive,
              ]}
            >
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Rarity</Text>
      <View style={styles.pills}>
        {RARITIES.map((r) => (
          <TouchableOpacity
            key={r}
            style={[styles.pill, selectedRarity === r && styles.pillActive]}
            onPress={() => setSelectedRarity(r)}
          >
            <Text
              style={[
                styles.pillText,
                selectedRarity === r && styles.pillTextActive,
              ]}
            >
              {r}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.inputMultiline]}
        value={description}
        onChangeText={setDescription}
        placeholder="Describe your card..."
        multiline
        numberOfLines={3}
      />

      <TouchableOpacity
        style={[styles.btn, (!name.trim() || !price.trim()) && styles.btnDisabled]}
        onPress={submit}
        disabled={!name.trim() || !price.trim()}
      >
        <Text style={styles.btnText}>Add to Shop</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#f8f3e8",
  },
  permissionText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    color: "#444",
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingBottom: 40,
    gap: 16,
  },
  cameraHint: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  cameraControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
    width: "100%",
    paddingHorizontal: 32,
  },
  flipBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  captureBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderWidth: 3,
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  captureInner: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#fff",
  },
  form: {
    flex: 1,
    backgroundColor: "#f8f3e8",
  },
  formContent: {
    padding: 20,
    paddingBottom: 40,
  },
  preview: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    resizeMode: "cover",
    marginBottom: 12,
  },
  retakeBtn: {
    alignSelf: "center",
    marginBottom: 20,
  },
  retakeBtnText: {
    color: "#ef5350",
    fontWeight: "700",
    fontSize: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333",
    marginBottom: 6,
    marginTop: 14,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  inputMultiline: {
    height: 80,
    textAlignVertical: "top",
  },
  pills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "#f1f1f1",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  pillActive: {
    backgroundColor: "#ef5350",
    borderColor: "#ef5350",
  },
  pillText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555",
  },
  pillTextActive: {
    color: "#fff",
  },
  btn: {
    backgroundColor: "#ef5350",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
  },
  btnDisabled: {
    opacity: 0.4,
  },
  btnText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
});
