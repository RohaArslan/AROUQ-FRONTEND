import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CommonStyles from '../../../assets/CommonStyles';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {Text} from 'react-native-gesture-handler';
import {Controller, useForm} from 'react-hook-form';
import {Button, TextInput} from 'react-native-paper';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import Fonts from '../../../styles/font';

import ErrorToast from '../../../components/ErrorToast';
import {Toast} from 'react-native-toast-notifications';
import {createStyle} from './styles';
import editRequest from '../../../services/request/editRequest';
import {replace} from '../../../navigations/MainNavigator';
import {useDispatch} from 'react-redux';
import {setBloodRequests} from '../../../redux/slice/requestSlice';

type EditBloodRequestType = {
  params: {
    _id: string;
    numberOfPints: number;
  };
};

const formSchema = z.object({
  numberOfPints: z.coerce
    .number()
    .min(1, 'Number cannot be less than 1')
    .max(5, 'Number of pints cannot be more than 5'),
});

const EditBloodRequest = () => {
  const {
    control,
    handleSubmit,
    setValue,
    formState: {errors},
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const commonStyle = CommonStyles(isDarkMode ? darkTheme : lightTheme);
  const navigation = useNavigation<StackNavigationProp<any>>();
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);
  const route = useRoute<RouteProp<EditBloodRequestType>>();
  const {_id, numberOfPints} = route.params;
  const {bloodRequest} = useAppSelector(state => state.bloodRequests); // or adjust based on your slice name

  const dispatch = useDispatch();

  useEffect(() => {
    setValue('numberOfPints', numberOfPints);
  }, [numberOfPints]);

  const handleEditRequest = async (values: z.infer<typeof formSchema>) => {
    try {
      const data = {_id, amount: Math.floor(Number(values.numberOfPints))};

      await editRequest(data);
      const updatedRequests = bloodRequest.map(request => {
        if (request._id === _id) {
          return {
            ...request,
            amount: values.numberOfPints, // update the amount
          };
        }
        return request;
      });

      dispatch(setBloodRequests(updatedRequests));
      Toast.show('Request has been updated');
      replace('MyRequestScreen');
    } catch (error: any) {
      ErrorToast(error.message);
    }
  };

  return (
    <View style={[commonStyle.authContainer, {height: '100%'}]}>
      <Icon
        onPress={() => navigation.goBack()}
        name="chevron-left"
        size={25}
        color={isDarkMode ? '#fff' : '#000'}
        style={styles.backArrow}
      />
      <View style={styles.forgotPassContainer}>
        <View>
          <Text style={styles.forgotPassText}>Edit Blood Request</Text>
        </View>
        <View>
          <Text style={styles.editReqText}>
            Enter the number of pints as per your new requirements
          </Text>
        </View>
        <View style={{display: 'flex', gap: 25}}>
          <View>
            <Controller
              name="numberOfPints"
              control={control}
              render={({field: {onChange, value}}) => (
                <TextInput
                  outlineColor="transparent"
                  outlineStyle={{borderRadius: 10}}
                  style={{
                    backgroundColor: '#FFF1F1',
                    height: 64,
                  }}
                  placeholderTextColor={'#A9A9A9'}
                  placeholder="Number of Pints"
                  value={String(value)}
                  textColor={isDarkMode ? '#fff' : '#000'}
                  onChangeText={onChange}
                  mode="outlined"
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  error={!!errors.numberOfPints}
                />
              )}
            />
            {errors.numberOfPints && (
              <Text style={[styles.error]}>
                {errors.numberOfPints.message as string}
              </Text>
            )}
          </View>
        </View>
        <Button
          style={styles.btnStyle}
          onPress={handleSubmit(handleEditRequest)}
          buttonColor="#9C2A25"
          labelStyle={{
            padding: 7,
            fontWeight: '800',
            fontFamily: Fonts.poppins,
            width: '100%',
            color: 'white',
          }}>
          <Text>Submit</Text>
        </Button>
      </View>
    </View>
  );
};

export default EditBloodRequest;
