import React, {useEffect, useState} from 'react';
import {View, Text, TextInput} from 'react-native';
import {useForm, Controller} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import {Button, RadioButton} from 'react-native-paper';
import createStyles from './styles';
import {darkTheme, lightTheme} from '../../../theme/theme';
import Fonts from '../../../styles/font';
import DatePicker from 'react-native-date-picker';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {ScrollView} from 'react-native-gesture-handler';
import DropDownPicker from 'react-native-dropdown-picker';
import {useNavigation} from '@react-navigation/native';
import createRequest from '../../../services/request/createRequest';
import {Toast} from 'react-native-toast-notifications';
import {StackNavigationProp} from '@react-navigation/stack';
import {useAppSelector} from '../../../redux/store';

// **Validation Schema**
const schema = z.object({
  requester: z.enum(['myself', 'someoneElse']),
  recipientName: z.string().min(2, 'Recipient Name is required').optional(),
  amount: z
    .string()
    .min(1, 'Number of pints are required')
    .max(5, 'Number of pints can not exceed 5'),
  hospital: z.string().min(1, 'Hospital is required'),
  reason: z.string().min(1, 'Reason is required'),
});

const CreateRequestScreen = () => {
  const [requester, setRequester] = useState('myself');
  const [open, setOpen] = useState<boolean>(false);
  const [bloodGroup, setBloodGroup] = useState<string | null>(null);
  const [bloodGroupError, setBloodGroupError] = useState<string | null>(null);
  const navigation = useNavigation<StackNavigationProp<any>>();
  const [dateError, setDateError] = useState<string | null>(null);
  const {user} = useAppSelector(state => state.user);
  const [items, setItems] = useState([
    {label: 'A+', value: 'A+'},
    {label: 'A-', value: 'A-'},
    {label: 'B+', value: 'B+'},
    {label: 'B-', value: 'B-'},
    {label: 'O+', value: 'O+'},
    {label: 'O-', value: 'O-'},
    {label: 'AB+', value: 'AB+'},
    {label: 'AB-', value: 'AB-'},
  ]);
  const {isDarkMode} = useAppSelector(state => state.theme);

  // Generate styles based on theme
  const styles = createStyles(isDarkMode ? darkTheme : lightTheme);
  const [dob, setDOB] = useState<boolean>(false);

  const [date, setDate] = useState<Date>();
  const [hospitalCoordinates, setHospitalCoordinates] = useState<{
    lat?: number;
    lng?: number;
  }>({lat: 0, lng: 0});

  const {
    control,
    handleSubmit,
    setValue,
    formState: {errors},
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      requester: 'myself',
      recipientName: '',
      amount: '',
      hospital: '',
      reason: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof schema>) => {
    if (!bloodGroup) setBloodGroupError('Blood group is required');

    const apiData = {
      forSomeoneElse: data.requester !== 'myself',
      name: data.recipientName,
      amount: data.amount,
      reason: data.reason,
      hospitalName: data.hospital,
      bloodGroup,
      dateTime: date,
      coordinates: hospitalCoordinates,
    };

    try {
      await createRequest(apiData as any);
      Toast.show('Request created successfully');
      navigation.push('Home');
    } catch (error: any) {
      console.log(error);
      Toast.show(error.message);
    }
  };

  const handleDateChange = (selectedDate: Date) => {
    if (!selectedDate || isNaN(selectedDate.getTime())) {
      setDateError('Date is required');
      return;
    }

    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    const selected = new Date(selectedDate);
    selected.setHours(0, 0, 0, 0);

    if (selected < currentDate) {
      setDateError('Date cannot be in the past');
    } else {
      setDateError('');
      setDate(selectedDate);
    }
  };

  useEffect(() => {
    if (requester === 'myself') {
      setValue('recipientName', user.name); // Set default when "Myself" is selected
    } else {
      setValue('recipientName', ''); // Reset when "Someone Else" is selected
    }
  }, [requester, setValue, user.name]);

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      {/* Requesting Blood For */}
      <Text style={styles.label}>Requesting Blood For *</Text>
      <View style={styles.radioGroup}>
        <RadioButton.Group
          onValueChange={value => setRequester(value)}
          value={requester}>
          <View style={styles.radioItem}>
            <RadioButton value="myself" color={'#000'} />
            <Text style={styles.label}>Myself</Text>
          </View>
        </RadioButton.Group>
        <RadioButton.Group
          onValueChange={value => setRequester(value)}
          value={requester}>
          <View style={styles.radioItem}>
            <RadioButton value="someoneElse" color={'#000'} />
            <Text style={styles.label}>Someone Else</Text>
          </View>
        </RadioButton.Group>
      </View>

      {/* Recipient Name (Conditional) */}
      {requester === 'someoneElse' && (
        <>
          <Text style={styles.label}>Recipient Name *</Text>
          <Controller
            control={control}
            name="recipientName"
            render={({field: {onChange, value}}) => (
              <TextInput
                style={styles.input}
                placeholder="Enter recipient name"
                onChangeText={onChange}
                value={value}
                placeholderTextColor={'#A9A9A9'}
              />
            )}
          />
          {errors.recipientName && (
            <Text style={styles.errorText}>{errors.recipientName.message}</Text>
          )}
        </>
      )}

      {/* Blood Group */}
      <Text style={styles.label}>Select Group *</Text>
      <DropDownPicker
        placeholder="Select Blood Group"
        listMode="SCROLLVIEW"
        open={open}
        value={bloodGroup}
        items={items}
        setValue={setBloodGroup}
        setOpen={setOpen}
        setItems={setItems}
        dropDownDirection="BOTTOM"
        closeOnBackPressed
        style={{
          backgroundColor: '#FFF1F1',
          marginBottom: 10,
        }}
        textStyle={styles.text}
        placeholderStyle={styles.placeholder}
        dropDownContainerStyle={styles.dropDownContainer}
        ArrowDownIconComponent={({style}) => (
          <View style={[style, styles.icon]}>
            <Icon name="chevron-down" size={20} color="#888" />
          </View>
        )}
        ArrowUpIconComponent={({style}) => (
          <View style={[style, styles.icon]}>
            <Icon name="chevron-up" size={20} color="#888" />
          </View>
        )}
      />

      {bloodGroupError && (
        <Text style={styles.errorText}>{'Blood group is required'}</Text>
      )}

      {/* Amount of Blood Required */}
      <Text style={styles.label}>Amount of Blood Required *</Text>
      <Controller
        control={control}
        name="amount"
        render={({field: {onChange, value}}) => (
          <TextInput
            style={styles.input}
            placeholder="No. of Bottles (Pints)"
            keyboardType="numeric"
            onChangeText={onChange}
            value={value}
            placeholderTextColor={'#A9A9A9'}
          />
        )}
      />
      {errors.amount && (
        <Text style={styles.errorText}>{errors.amount.message}</Text>
      )}

      {/* Date and Time */}
      <Text style={styles.label}>Date and Time *</Text>
      <View>
        {/* <Text style={styles.inputHeader}>Date of Birth*</Text> */}
        <Button
          style={styles.dobPicker}
          buttonColor="00FFFFFF"
          labelStyle={{
            padding: 10,
            fontWeight: '800',
            fontFamily: Fonts.poppins,
            width: '100%',
            color: '#9C2A25',
            backgroundColor: '#FFF1F1',
          }}
          onPress={() => setDOB(true)}>
          <View style={styles.dobTextWrapper}>
            <Text style={styles.dobtext}>
              {date ? date.toDateString() : 'Date and Time'}
            </Text>
            <View>
              <Icon name="calendar" size={20} color="#888" />
            </View>
          </View>
        </Button>
        <DatePicker
          modal
          mode="datetime"
          open={dob}
          date={new Date()}
          onDateChange={handleDateChange}
          onConfirm={(selectedDate: Date) => {
            setDOB(false);
            setDate(selectedDate);
          }}
          onCancel={() => {
            setDOB(false);
          }}
        />
      </View>
      {dateError && <Text style={styles.errorText}>{dateError}</Text>}

      {/* Hospital Name */}
      <Text style={styles.label}>Hospital Name *</Text>
      {/* No ScrollView around GooglePlacesAutocomplete */}
      <View style={{flex: 1, position: 'relative'}}>
        <GooglePlacesAutocomplete
          textInputProps={{
            placeholderTextColor: '#000',
            returnKeyType: 'search',
          }}
          placeholder="Search Hospital"
          fetchDetails={true}
          onPress={(data, details = null) => {
            const hospitalName = data.description;
            const coordinates = {
              lat: details?.geometry.location.lat,
              lng: details?.geometry.location.lng,
            };
            setValue('hospital', hospitalName);
            setHospitalCoordinates(coordinates);
          }}
          query={{
            key: 'AIzaSyBkIX0rBK9ckrMmxKVxcRRoVspaPrEL8K4',
            language: 'en',
            types: 'establishment',
            components: 'country:pk',
          }}
          styles={{
            textInput: {
              height: 50,
              borderColor: '#ccc',
              borderWidth: 1,
              borderRadius: 8,
              paddingHorizontal: 10,
              color: '#000',
              backgroundColor: '#FFF1F1',
            },
            textInputContainer: {
              borderTopWidth: 0,
              borderBottomWidth: 0,
            },
            listView: {
              position: 'absolute',
              top: 50, // adjust as needed
              zIndex: 1000,
              backgroundColor: 'white',
              elevation: 5,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 0, height: 2},
              shadowOpacity: 0.2,
              shadowRadius: 5,
              maxHeight: 200,
            },
            description: {color: '#000'},
            row: {
              padding: 13,
              height: 50,
              flexDirection: 'row',
              alignItems: 'center',
              borderBottomColor: '#eee',
              borderBottomWidth: 1,
            },
            separator: {height: 0.5, backgroundColor: '#c8c7cc'},
          }}
        />
      </View>

      {errors.hospital && (
        <Text style={styles.errorText}>{errors.hospital.message}</Text>
      )}

      {/* Reason */}
      <Text style={styles.label}>Why do you need blood? *</Text>
      <Controller
        control={control}
        name="reason"
        render={({field: {onChange, value}}) => (
          <TextInput
            style={styles.textArea}
            placeholder="Patient Condition"
            multiline
            onChangeText={onChange}
            value={value}
            placeholderTextColor={'#A9A9A9'}
          />
        )}
      />
      {errors.reason && (
        <Text style={styles.errorText}>{errors.reason.message}</Text>
      )}

      {/* Submit Button */}
      <Button
        onPress={handleSubmit(onSubmit)}
        style={styles.btnStyle}
        buttonColor="#9C2A25"
        labelStyle={{
          padding: 7,
          fontWeight: '800',
          fontFamily: Fonts.poppins,
          width: '100%',
          color: 'white',
        }}>
        <Text>Create Request</Text>
      </Button>
    </ScrollView>
  );
};

export default CreateRequestScreen;
