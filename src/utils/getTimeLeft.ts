import moment from 'moment';

const getTimeLeft = (dateTime: string) => {
  const now = moment();
  const targetTime = moment(dateTime);
  const duration = moment.duration(targetTime.diff(now));

  if (duration.asMilliseconds() <= 0) {
    return 'Expired';
  } else if (duration.asDays() >= 1) {
    return `${Math.floor(duration.asDays())} days left`;
  } else if (duration.asHours() >= 1) {
    return `${Math.floor(duration.asHours())} hours left`;
  } else {
    return `${Math.ceil(duration.asMinutes())} minutes left`;
  }
};

export default getTimeLeft;
