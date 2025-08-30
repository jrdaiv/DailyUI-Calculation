import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

export default function Calculator() {
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);

  const handleNumberPress = (number: string) => {
    setCurrentValue((prev) => (prev === '0' ? number : prev + number));
  };

  const handleOperatorPress = (op: string) => {
    setOperator(op);
    setPreviousValue(currentValue);
    setCurrentValue('0');
  };

  const handleClear = () => {
    setCurrentValue('0');
    setPreviousValue(null);
    setOperator(null);
  };

  const handleEqualPress = () => {
    if (!previousValue || !operator) {
      return;
    }

    const prev = parseFloat(previousValue);
    const curr = parseFloat(currentValue);

    let result = 0;

    switch (operator) {
      case '+':
        result = prev + curr;
        break;
      case '-':
        result = prev - curr;
        break;
      case '*':
        result = prev * curr;
        break;
      case '/':
        result = prev / curr;
        break;
      default:
        break;
    }

    setCurrentValue(result.toString());
    setPreviousValue(null);
    setOperator(null);
  };

  const buttons = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', 'C', '0', '=', '+'];

  return (
    <View className="flex-1 items-center justify-center">
      <View className='border p-5 bg-black/40'>
        <View className="items-center justify-center ">
          <Text className="mb-2 w-64 border bg-black/40 text-4xl text-white text-center justify-center">{currentValue}</Text>
        </View>

        <View className="w-64 flex-row flex-wrap bg-black/40">
          {buttons.map((btn, btnIndex) => (
            <TouchableOpacity
              className="h-16 w-1/4 items-center justify-center border"
              key={btnIndex}
              onPress={() => {
                if (!isNaN(Number(btn))) {
                  handleNumberPress(btn);
                } else if (btn === 'C') {
                  handleClear();
                } else if (btn === '=') {
                  handleEqualPress();
                } else if (btn === '+' || btn === '-' || btn === '*' || btn === '/') {
                  handleOperatorPress(btn);
                }
              }}>
              <Text className="border text-white bg-orange-500/90 px-2 text-2xl">{btn}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}
