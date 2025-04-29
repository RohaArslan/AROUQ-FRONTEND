import React from 'react';
import {ScrollView, Text, View, TouchableOpacity} from 'react-native';
import {useAppSelector} from '../../redux/store';
import styles from './style';
import {lightTheme, darkTheme} from '../../theme/theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const TermsAndConditionsScreen = ({navigation}) => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const currentStyles = styles(isDarkMode ? darkTheme : lightTheme);

  const renderListItem = (text: string) => (
    <View style={currentStyles.listItemContainer}>
      <Text style={currentStyles.bulletPoint}>•</Text>
      <Text style={currentStyles.listItemText}>{text}</Text>
    </View>
  );

  return (
    <View style={{flex: 1}}>
      {/* Back button positioned absolutely */}
      <TouchableOpacity
        style={{
          position: 'absolute',
          top: 28,
          left: 2,
          zIndex: 1,
          padding: 6,
        }}
        onPress={() => navigation.goBack()}>
        <Icon name="chevron-left" size={30} color={currentStyles.title.color} />
      </TouchableOpacity>

      {/* Your existing content */}
      <ScrollView
        style={currentStyles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingTop: 16}} // Add some top padding
      >
        <Text style={currentStyles.title}>Terms and Conditions</Text>
        <Text style={currentStyles.subtitle}>
          Effective: {new Date().toLocaleDateString()}
        </Text>

        <View style={currentStyles.section}>
          <Text style={currentStyles.sectionTitle}>User Conduct</Text>
          {renderListItem(
            'Creating fake blood requests is strictly prohibited',
          )}
          {renderListItem('Commercial use of Arouq platform is forbidden')}
          {renderListItem('Users must provide accurate medical information')}
        </View>

        <View style={currentStyles.section}>
          <Text style={currentStyles.sectionTitle}>Data Usage</Text>
          <Text style={currentStyles.text}>
            Arouq collects and processes your data responsibly:
          </Text>
          {renderListItem('Location data for donor-recipient matching')}
          {renderListItem('Health information for blood compatibility checks')}
          {renderListItem('Contact details for coordination purposes')}
        </View>

        <View style={currentStyles.section}>
          <Text style={currentStyles.sectionTitle}>Medical Disclaimer</Text>
          <Text style={currentStyles.text}>
            Arouq is a connection platform only:
          </Text>
          {renderListItem('Does not verify medical information')}
          {renderListItem('Not responsible for transfusion outcomes')}
          {renderListItem('All screenings must be done at certified centers')}
        </View>

        <Text style={currentStyles.footer}>
          Contact: tabaraksohail96@gmail.com
        </Text>
      </ScrollView>
    </View>
  );
};

export default TermsAndConditionsScreen;
