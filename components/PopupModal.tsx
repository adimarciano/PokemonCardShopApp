import React, { useEffect, useState } from "react";
import {Alert,Modal,StyleSheet,Text,TouchableOpacity,View,} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

type PopupModalProps = {
  show: boolean;
  cardName?: string;
  onClose?: () => void;
};

export default function PopupModal({
  show,
  cardName = "Item",
  onClose,
}: PopupModalProps) {
  const [modalVisible, setModalVisible] = useState(show);

  useEffect(() => {
    setModalVisible(show);
  }, [show]);

  const handleClose = () => {
    setModalVisible(false);
    if (onClose) onClose();
  };

  return (
    <SafeAreaProvider>
      <View style={styles.centeredView}>
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            Alert.alert("Closing notification");
            setModalVisible(!modalVisible);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>✓ Added to Cart</Text>
              <Text style={styles.cardNameText}>{cardName}</Text>
              <TouchableOpacity
                style={[styles.button, styles.buttonClose]}
                onPress={handleClose}
              >
                <Text style={styles.textStyle}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonClose: {
    backgroundColor: "#2196F3",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: "#4CAF50",
  },
  cardNameText: {
    marginBottom: 15,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});
