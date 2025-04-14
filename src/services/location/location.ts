import axios from 'axios';

export const geocodeLocation = async (lat: number, lng: number) => {
  try {
    const response = await axios.get(
      'https://maps.googleapis.com/maps/api/geocode/json?address=' +
        lat +
        ',' +
        lng,
      {
        params: {
          key: 'AIzaSyBkIX0rBK9ckrMmxKVxcRRoVspaPrEL8K4',
        },
      },
    );
    return response.data.results[0].formatted_address;
  } catch (error) {
    console.error('Error fetching location details:', error);
    return null;
  }
};

export const fetchRoadDistance = async (origin, destination) => {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/distancematrix/json?units=metric&origins=${
        origin.latitude
      },${origin.longitude}&destinations=${destination.lat},${
        destination.lng
      }&key=${'AIzaSyBkIX0rBK9ckrMmxKVxcRRoVspaPrEL8K4'}`,
    );

    const data = response.data;

    if (data.status === 'OK' && data.rows[0].elements[0].status === 'OK') {
      const distance = data.rows[0].elements[0].distance.value / 1000; // distance in km
      return distance;
    } else {
      console.log('Error fetching distance:', data);
      return null;
    }
  } catch (error) {
    console.error('Error with the Distance Matrix API:', error);
    return null;
  }
};
