import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const questions = [
  {
    question: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    correctIndex: 2, // Paris is at index 2, not 3
  },
  {
    question: 'Which planet is known as the Red Planet?',
    options: ['Earth', 'Venus', 'Jupiter', 'Mars'],
    correctIndex: 3, // Mars is at index 3, not 4
  },
  {
    question: 'How many continents are there on Earth?',
    options: ['5', '6', '7', '8'],
    correctIndex: 2, // 7 is at index 2
  },
  {
    question: 'What is the capital of India?',
    options: ['Mumbai', 'New Delhi', 'Kolkata', 'Goa'],
    correctIndex: 1, // New Delhi is at index 1, not 2
  },
  {
    question: 'Who is the fastest animal on land?',
    options: ['Lion', 'Tiger', 'Cheetah', 'Horse'],
    correctIndex: 2, // Cheetah is index 2, not 3
  },
];


export default function QuizApp() {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleOptionPress = (index) => {
    setSelectedOption(index);
  };

  const handleNextPress = () => {
    if (selectedOption === null) return; // prevent going forward without selecting

    if (selectedOption === questions[currentQIndex].correctIndex) {
      setScore(score + 1);
    }

    setSelectedOption(null);

    if (currentQIndex + 1 < questions.length) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      setShowScore(true);
    }
  };

  const handleRestart = () => {
    setCurrentQIndex(0);
    setScore(0);
    setSelectedOption(null);
    setShowScore(false);
  };

  if (showScore) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>Your Score: {score} / {questions.length}</Text>
          <TouchableOpacity onPress={handleRestart} style={styles.button}>
            <Text style={styles.buttonText}>Restart Quiz</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const currentQuestion = questions[currentQIndex];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>
      </View>

      <View style={styles.optionsContainer}>
        {currentQuestion.options.map((option, index) => {
          const isSelected = selectedOption === index;
          return (
            <TouchableOpacity
              key={index}
              onPress={() => handleOptionPress(index)}
              style={[
                styles.optionButton,
                isSelected && styles.selectedOption,
              ]}
            >
              <Text style={[styles.optionText, isSelected && styles.selectedOptionText]}>
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        onPress={handleNextPress}
        style={[styles.button, selectedOption === null && styles.buttonDisabled]}
        disabled={selectedOption === null}
      >
        <Text style={styles.buttonText}>
          {currentQIndex + 1 === questions.length ? 'Show Score' : 'Next'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
  questionContainer: {
    marginTop: 50,
  },
  questionText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  optionsContainer: {
    marginVertical: 30,
  },
  optionButton: {
    backgroundColor: '#eee',
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
  },
  selectedOption: {
    backgroundColor: '#0084ff',
  },
  optionText: {
    fontSize: 18,
    color: '#333',
  },
  selectedOptionText: {
    color: 'white',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#0084ff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#a0c4ff',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
  scoreContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
  },
});