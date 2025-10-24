import React from 'react';
import {Modal, View, Text, TouchableOpacity} from 'react-native';
import styles from './styles';

type DistanceModalProps = {
  visible: boolean;
  onClose: () => void;
  onSelect: (distance: number) => void;
  selectedDistance: number;
};

const DistanceModal: React.FC<DistanceModalProps> = ({
  visible,
  onClose,
  onSelect,
  selectedDistance,
}) => {
  const distances = [20, 50, 100];

  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Text style={styles.title}>Select Distance</Text>
          {distances.map(distance => (
            <TouchableOpacity
              key={distance}
              style={styles.option}
              onPress={() => onSelect(distance)}>
              <Text
                style={[
                  styles.optionText,
                  selectedDistance === distance && styles.selectedOptionText,
                ]}>
                {distance} km
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default DistanceModal;
