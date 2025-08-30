import Calculator from 'screens/Calculator';
import './global.css';
import { View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-black/40">
      <Calculator />
    </View>
  );
}
