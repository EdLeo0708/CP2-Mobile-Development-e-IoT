import React, { useState } from 'react';
import {View, Text, TextInput, TouchableOpacity, ScrollView, Alert, Image, Button, Modal } from 'react-native';
import styles from './assets/stylesheet';

export default function App() {
  const [num1, setNum1] = useState<string>('');
  const [num2, setNum2] = useState<string>('');
  const [operacao, setOperacao] = useState<string>('soma');
  const [resultado, setResultado] = useState<string | null>(null);
  const [precisao, setPrecisao] = useState<string>('4');
  const [pickerVisible, setPickerVisible] = useState<boolean>(false);

  function validarENumeros() {
    const a = parseFloat(num1.replace(',', '.'));
    const b = parseFloat(num2.replace(',', '.'));
    if (isNaN(a) || isNaN(b)) {
      Alert.alert('Atenção', 'Digite números válidos nos dois campos.');
      return null;
    }
    return { a, b };
  }

  function calcular() {
    const vb = validarENumeros();
    if (!vb) return;
    const { a, b } = vb;

    let r = 0;
    switch (operacao) {
      case 'soma':
        r = a + b;
        break;
      case 'subtracao':
        r = a - b;
        break;
      case 'multiplicacao':
        r = a * b;
        break;
      case 'divisao':
        if (b === 0) {
          Alert.alert('Erro', 'Divisão por zero não permitida.');
          return;
        }
        r = a / b;
        break;
      default:
        Alert.alert('Erro', 'Operação inválida.');
        return;
    }
    const p = Math.max(0, Math.min(10, parseInt(precisao || '0', 10)));
    const fixed = Number(r).toFixed(p);
    setResultado(fixed);
  }

  function limpar() {
    setNum1('');
    setNum2('');
    setResultado(null);
  }

  function escolherOperacao(op: string) {
    setOperacao(op);
    setPickerVisible(false);
  }

  const opcoes = [
    { label: 'Adição (+)', value: 'soma' },
    { label: 'Subtração (-)', value: 'subtracao' },
    { label: 'Multiplicação (×)', value: 'multiplicacao' },
    { label: 'Divisão (÷)', value: 'divisao' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Image
          source={require('./assets/img/img1.jpg')}
          style={styles.logo}
        />

        <Text style={styles.title}>Calculadora Estilizada</Text>

        <Text style={styles.label}>Número 1</Text>
        <TextInput
          style={styles.input}
          value={num1}
          onChangeText={setNum1}
          keyboardType="numeric"
          placeholder="Ex: 12.5"
        />

        <Text style={styles.label}>Número 2</Text>
        <TextInput
          style={styles.input}
          value={num2}
          onChangeText={setNum2}
          keyboardType="numeric"
          placeholder="Ex: 3"
        />

        <Text style={[styles.label, { marginTop: 6 }]}>Operação</Text>
        <TouchableOpacity
          style={styles.pickerButton}
          onPress={() => setPickerVisible(true)}
        >
          <Text style={styles.pickerText}>
            {opcoes.find((o) => o.value === operacao)?.label}
          </Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <TouchableOpacity style={styles.calcButton} onPress={calcular}>
            <Text style={styles.calcButtonText}>Calcular</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.clearButton} onPress={limpar}>
            <Text style={styles.clearButtonText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        {resultado !== null && (
          <Text style={styles.result}>Resultado: {resultado}</Text>
        )}

        <View style={styles.separator} />
        <Text style={styles.subtitle}>Configurações</Text>

        <Text style={styles.label}>Casas decimais (0–10)</Text>
        <TextInput
          style={styles.input}
          value={precisao}
          onChangeText={(t) => setPrecisao(t.replace(/[^0-9]/g, ''))}
          keyboardType="numeric"
          placeholder="4"
        />

        <View style={{ marginTop: 10, width: '100%' }}>
          <Button
            title="Salvar configurações (simula)"
            onPress={() => Alert.alert('Salvo', 'Configurações aplicadas.')}
          />
        </View>
      </View>

      <Modal visible={pickerVisible} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Escolha a operação</Text>
            {opcoes.map((opt) => (
              <TouchableOpacity
                key={opt.value}
                style={styles.modalOption}
                onPress={() => escolherOperacao(opt.value)}
              >
                <Text style={styles.modalOptionText}>{opt.label}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={[styles.modalOption, { marginTop: 10, backgroundColor: '#eee' }]}
              onPress={() => setPickerVisible(false)}
            >
              <Text style={[styles.modalOptionText, { color: '#333' }]}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}