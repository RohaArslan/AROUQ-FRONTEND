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
          key:
            process.env.GOOGLE_API_KEY ||
            'AIzaSyBLcicsNJ0e59nWnyU1Tk3ChjZ7iQ07WLk',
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
      },${origin.longitude}&destinations=${destination.latitude},${
        destination.longitude
      }&key=${
        process.env.GOOGLE_API_KEY || 'AIzaSyBLcicsNJ0e59nWnyU1Tk3ChjZ7iQ07WLk'
      }`,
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
