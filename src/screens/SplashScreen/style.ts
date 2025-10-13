import {StyleSheet} from 'react-native';
import COLORS from '../../utils/Colors';
import { horizontalScale, verticalScale } from '../../utils/Metrics';

const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor:COLORS.White},
  logo: {
    height: verticalScale(200),
    width:horizontalScale(300),
    resizeMode: 'contain',
    marginVertical: 30,
  
  },
  viewCon:{backgroundColor:COLORS.White,flex:1,justifyContent:"center",alignItems:"center"}
});

export default styles;
