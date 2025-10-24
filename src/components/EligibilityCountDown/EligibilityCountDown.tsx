import React from 'react';
import {View, Text} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import styles from './styles';
import moment from 'moment';

const EligibilityCountDown = ({
  lastDonationDate,
}: {
  lastDonationDate: string | null;
}) => {
  const calculateRemainingDays = () => {
    const donationDate = new Date(lastDonationDate ?? '');
    const targetDate = new Date(donationDate);
    targetDate.setDate(donationDate.getDate() + 40);

    const today = new Date();
    const differenceInTime = targetDate.getTime() - today.getTime();
    const differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24));
    return differenceInDays > 0 ? differenceInDays : 0;
  };

  const remainingDays = calculateRemainingDays();
  const daysPassed = 40 - remainingDays;
  const percentage = daysPassed / 40;

  const radius = 70;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - percentage);

  const getNextDonationDate = () => {
    const donationDate = new Date(lastDonationDate ?? '');
    const nextDonationDate = new Date(donationDate);
    nextDonationDate.setDate(donationDate.getDate() + 40);
    return nextDonationDate;
  };

  const nextDonationDate = getNextDonationDate();

  return (
    <>
      <View style={styles.container}>
        <View style={styles.progressWrapper}>
          <Svg
            width={150}
            height={150}
            style={{position: 'absolute', transform: [{rotate: '-90deg'}]}}>
            <Circle
              stroke="#E5E5E5"
              fill="none"
              cx="75"
              cy="75"
              r={radius}
              strokeWidth={strokeWidth}
            />
            <Circle
              stroke="#E55C5C"
              fill="none"
              cx="75"
              cy="75"
              r={radius}
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </Svg>

          <View style={styles.innerCircle}>
            {remainingDays === 0 ? (
              <Text style={styles.text}>Available{'\n'}To Donate Blood</Text>
            ) : (
              <Text style={styles.text}>
                Not Available To {'\n'}
                Donate Blood
              </Text>
            )}
          </View>
        </View>
      </View>

      <View style={styles.daysInfo}>
        <View style={styles.remainingDaysInfo}>
          <Text style={styles.dayPassed}>{daysPassed}</Text>
          <Text style={styles.remainingDays}>/40 Days</Text>
        </View>
        <Text style={styles.nextDonation}>
          {remainingDays} Days Until Next Donation
        </Text>
      </View>

      <View style={styles.nextDonationDate}>
        <Text style={styles.nextDonationDateText}>
          Next Donation: {moment(nextDonationDate).format('DD MMMM YYYY')}
        </Text>
      </View>
    </>
  );
};

export default EligibilityCountDown;
