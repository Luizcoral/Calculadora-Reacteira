import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { Provider as PaperProvider, Text, Button, Surface } from 'react-native-paper';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [firstValue, setFirstValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecond, setWaitingForSecond] = useState(false);

  const handleNumber = (num) => {
    if (waitingForSecond) {
      setDisplay(String(num));
      setWaitingForSecond(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForSecond) {
      setDisplay('0.');
      setWaitingForSecond(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperator = (op) => {
    const current = parseFloat(display);
    if (firstValue !== null && !waitingForSecond) {
      const result = calculate(firstValue, current, operator);
      setDisplay(String(result));
      setFirstValue(result);
    } else {
      setFirstValue(current);
    }
    setOperator(op);
    setWaitingForSecond(true);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return parseFloat((a + b).toFixed(10));
      case '-': return parseFloat((a - b).toFixed(10));
      case '*': return parseFloat((a * b).toFixed(10));
      case '/': return b !== 0 ? parseFloat((a / b).toFixed(10)) : 'Erro';
      default: return b;
    }
  };

  const handleEquals = () => {
    if (operator && firstValue !== null) {
      const current = parseFloat(display);
      const result = calculate(firstValue, current, operator);
      setDisplay(String(result));
      setFirstValue(null);
      setOperator(null);
      setWaitingForSecond(false);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setFirstValue(null);
    setOperator(null);
    setWaitingForSecond(false);
  };

  const handleToggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const CalcButton = ({ label, onPress, type = 'number' }) => {
    const bgColors = {
      operator: '#BB86FC',
      function: '#3A3A3C',
      number: '#2C2C2E',
      equals: '#BB86FC',
    };
    const textColors = {
      operator: '#000',
      function: '#fff',
      number: '#fff',
      equals: '#000',
    };

    return (
      <Button
        mode="contained"
        onPress={onPress}
        style={[styles.button, { backgroundColor: bgColors[type] }]}
        labelStyle={[styles.buttonLabel, { color: textColors[type] }]}
        contentStyle={styles.buttonContent}
      >
        {label}
      </Button>
    );
  };

  return (
    <PaperProvider>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Display */}
          <Surface style={styles.displaySurface} elevation={4}>
            {operator && firstValue !== null && (
              <Text style={styles.expression}>
                {firstValue} {operator}
              </Text>
            )}
            <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
              {display}
            </Text>
          </Surface>

          {/* Botoes */}
          <View style={styles.buttonsContainer}>
            <View style={styles.row}>
              <CalcButton label="AC" onPress={handleClear} type="function" />
              <CalcButton label="+/-" onPress={handleToggleSign} type="function" />
              <CalcButton label="%" onPress={handlePercent} type="function" />
              <CalcButton label="÷" onPress={() => handleOperator('/')} type="operator" />
            </View>
            <View style={styles.row}>
              <CalcButton label="7" onPress={() => handleNumber('7')} />
              <CalcButton label="8" onPress={() => handleNumber('8')} />
              <CalcButton label="9" onPress={() => handleNumber('9')} />
              <CalcButton label="×" onPress={() => handleOperator('*')} type="operator" />
            </View>
            <View style={styles.row}>
              <CalcButton label="4" onPress={() => handleNumber('4')} />
              <CalcButton label="5" onPress={() => handleNumber('5')} />
              <CalcButton label="6" onPress={() => handleNumber('6')} />
              <CalcButton label="−" onPress={() => handleOperator('-')} type="operator" />
            </View>
            <View style={styles.row}>
              <CalcButton label="1" onPress={() => handleNumber('1')} />
              <CalcButton label="2" onPress={() => handleNumber('2')} />
              <CalcButton label="3" onPress={() => handleNumber('3')} />
              <CalcButton label="+" onPress={() => handleOperator('+')} type="operator" />
            </View>
            <View style={styles.row}>
              <CalcButton label="0" onPress={() => handleNumber('0')} />
              <CalcButton label="." onPress={handleDecimal} />
              <CalcButton label="=" onPress={handleEquals} type="equals" />
            </View>
          </View>
        </View>
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#121212',
  },
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 16,
    justifyContent: 'flex-end',
  },
  displaySurface: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    minHeight: 120,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  expression: {
    fontSize: 18,
    color: '#888',
    marginBottom: 4,
  },
  displayText: {
    fontSize: 64,
    color: '#FFFFFF',
    fontWeight: '300',
  },
  buttonsContainer: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  button: {
    flex: 1,
    borderRadius: 50,
  },
  buttonContent: {
    height: 70,
  },
  buttonLabel: {
    fontSize: 24,
    fontWeight: '500',
  },
});
