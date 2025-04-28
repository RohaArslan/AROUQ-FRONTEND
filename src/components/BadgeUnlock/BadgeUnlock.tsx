import React, {useEffect, useRef, useState} from 'react';
import {Modal, View, Dimensions, TouchableOpacity} from 'react-native';
import {useDispatch} from 'react-redux';
import * as Animatable from 'react-native-animatable';
import ConfettiCannon from 'react-native-confetti-cannon';
import {addShownBadge} from '../../redux/slice/badgeSlice';
import {useAppSelector} from '../../redux/store';
import {Text} from 'react-native-gesture-handler';
import styles from './styles';

const {width} = Dimensions.get('window');

interface BadgeUnlockProps {
  badgeId: string;
  badgeImage: any;
  visible: boolean;
  onClose: () => void;
}

const BadgeUnlockModal = ({
  badgeId,
  badgeImage,
  visible,
  onClose,
}: BadgeUnlockProps) => {
  const dispatch = useDispatch();
  const confettiRef = useRef<any>(null);
  const [showContinueButton, setShowContinueButton] = useState(false);

  const shownBadges = useAppSelector(
    state => state.badgeCelebration.shownBadges,
  );

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!shownBadges.includes(badgeId) && visible) {
      setShowModal(true);
      setTimeout(() => confettiRef.current?.start(), 1200);
      dispatch(addShownBadge(badgeId));
    }
  }, [badgeId, visible]);

  const handleClose = () => {
    setShowContinueButton(false);
    onClose();
  };

  if (!showModal) return null;

  return (
    <Modal
      transparent
      animationType="fade"
      visible={showModal}
      onRequestClose={handleClose}>
      <View style={styles.overlay}>
        {/* Rotating Rays Background */}
        <Animatable.View
          animation="rotate"
          iterationCount="infinite"
          duration={5000}
          easing="linear"
          style={styles.raysWrapper}></Animatable.View>

        {/* Badge */}
        <Animatable.Image
          animation="bounceIn"
          duration={1500}
          source={badgeImage}
          style={styles.badge}
          onAnimationEnd={() => {
            setShowContinueButton(true); // <-- Trigger after badge animation
            confettiRef.current?.start();
          }}
        />

        {/* Congrats Text */}
        <Animatable.Text
          animation="fadeInDown"
          delay={800}
          style={styles.congratsText}>
          🎉 Congratulations! 🎉
        </Animatable.Text>

        {/* Confetti Explosion */}
        <ConfettiCannon
          count={100}
          origin={{x: width / 2, y: 0}}
          autoStart={false}
          ref={confettiRef}
          fadeOut
        />
        {showContinueButton && (
          <Animatable.View
            animation="slideInUp"
            duration={1000}
            style={styles.continueButtonWrapper}>
            <TouchableOpacity
              style={styles.continueButton}
              onPress={handleClose}>
              <Text style={styles.continueButtonText}>Continue</Text>
            </TouchableOpacity>
          </Animatable.View>
        )}
      </View>
    </Modal>
  );
};

export default BadgeUnlockModal;
