import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';

const BUTTONS = [
  ['C', '+/-', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [firstValue, setFirstValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecond, 

setWaitingForSecond] = useState(false);

  const handleNumber = (num: string) => {
    if (waitingForSecond) {
      setDisplay(num);
      setWaitingForSecond(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperator = (op: string) => {
    const current = parseFloat(display);
    if (firstValue !== null && !waitingForSecond) {
      const result = calculate(firstValue, current, operator!);
      setDisplay(String(result));
      setFirstValue(result);
    } else {

      setFirstValue(current);
    }
    setOperator(op);
    setWaitingForSecond(true);
  };

  const calculate = (a: number, b: number, op: string) => {
    switch (op) {
      case '+': return parseFloat((a + b).toPrecision(10));
      case '−': return parseFloat((a - b).toPrecision(10));
      case '×': return parseFloat((a * b).toPrecision(10));
      case '÷': return b !== 0 ? parseFloat((a / b).toPrecision(10)) : 0;
      default: return b;
    }
  };

  const handlePress = (btn: string) => {
    if (btn === 'C') {
      setDisplay('0'); setFirstValue(null); setOperator(null); setWaitingForSecond(false);
    } else if (btn === '+/-') {
      setDisplay(String(parseFloat(display) * -1));
    } else if (btn === '%') {
      setDisplay(String(parseFloat(display) / 100));
    } else if (btn === '.') {
      if (!display.includes('.')) setDisplay(display + '.');
    } else if (btn === '=') {
      if (firstValue === null || operator === null) return;
      const result = calculate(firstValue, parseFloat(display), operator);
      setDisplay(String(result));
      setFirstValue(null); setOperator(null); 

setWaitingForSecond(false);
    } else if (['÷', '×', '−', '+'].includes(btn)) {
      handleOperator(btn);
    } else {
      handleNumber(btn);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>{display}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        {BUTTONS.map((row, i) => (
          <View key={i} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity

                key={btn}
                style={[
                  styles.button,
                  btn === '=' || ['÷','×','−','+'].includes(btn) ? styles.operatorButton :
                  ['C','+/-','%'].includes(btn) ? styles.topButton : styles.numberButton,
                  btn === '0' && styles.zeroButton,
                ]}
                onPress={() => handlePress(btn)}
              >
                <Text style={[
                  styles.buttonText,
                  btn === '=' || ['÷','×','−','+'].includes(btn) ? styles.operatorText :
                  ['C','+/-','%'].includes(btn) ? styles.topText : styles.numberText,
                ]}>{btn}</Text>
              </TouchableOpacity>

            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a1a', justifyContent: 'flex-end' },
  displayContainer: { padding: 28, alignItems: 'flex-end' },
  displayText: { color: '#fff', fontSize: 68, fontWeight: '200' },
  buttonsContainer: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  button: { width: 80, height: 80, 

borderRadius: 40, alignItems: 'center', justifyContent: 'center' },
  zeroButton: { width: 172, alignItems: 'flex-start', paddingLeft: 28 },
  numberButton: { backgroundColor: '#333' },
  topButton: { backgroundColor: '#a5a5a5' },
  operatorButton: { backgroundColor: '#FF9F0A' },
  buttonText: { fontSize: 30 },
  numberText: { color: '#fff' },
  topText: { color: '#000' },
  operatorText: { color: '#fff' },
});
