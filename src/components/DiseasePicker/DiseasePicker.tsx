import React, {useState} from 'react';
import {ScrollView, Text, View} from 'react-native';
import DropDownPicker, {
  ItemType,
  ValueType,
} from 'react-native-dropdown-picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {createStyle} from './styles';
import {darkTheme, lightTheme} from '../../theme/theme';
import {useAppSelector} from '../../redux/store';

type DiseasePickerProps = {
  disease: ValueType[];
  setDisease: (item: ValueType[]) => void;
};

const DiseasePicker = ({disease, setDisease}: DiseasePickerProps) => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);

  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);

  const [bloodDiseases, setBloodDiseases] = useState<ItemType<ValueType>[]>([
    {label: 'Anemia', value: 'Anemia'},
    {label: 'Leukemia', value: 'Leukemia'},
    {label: 'Hemophilia', value: 'Hemophilia'},
    {label: 'Sickle Cell Disease', value: 'Sickle Cell Disease'},
    {label: 'Thalassemia', value: 'Thalassemia'},
    {label: 'Von Willebrand Disease', value: 'Von Willebrand Disease'},
    {label: 'Others', value: 'Others'},
  ]);
  const [openDisease, setOpenDisease] = useState(false);
  return (
    <>
      <Text style={styles.inputHeader}>Any Diseases</Text>
      {/* <ScrollView horizontal style={styles.container}>
        {disease.map((disease, index) => (
          <View key={index} style={styles.badgeContainer}>
            <Text style={styles.badgeText}>{disease}</Text>
          </View>
        ))}
      </ScrollView> */}
      <DropDownPicker
        placeholder="Select Diseases"
        multiple
        listMode="SCROLLVIEW"
        open={openDisease}
        mode="BADGE"
        value={disease}
        items={bloodDiseases}
        setOpen={setOpenDisease}
        setValue={setDisease as any}
        setItems={setBloodDiseases}
        dropDownDirection="TOP"
        closeOnBackPressed
        
        style={styles.multiSelectDropdown}
        textStyle={styles.text}
        badgeDotColors={[
          '#e76f51',
          '#e76f51',
          '#e76f51',
          '#e76f51',
          '#e76f51',
          '#e76f51',
          '#e76f51',
          '#e76f51',
          '#e76f51',
        ]}
        CloseIconComponent={({style}) => (
          <View style={[style, styles.icon]}>
            <Icon name="close" size={20} color="#888" />
          </View>
        )}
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
    </>
  );
};

export default DiseasePicker;
