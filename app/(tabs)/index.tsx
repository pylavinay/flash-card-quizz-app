import React, { useState, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Animated,
} from 'react-native';

export default function HomeScreen() {

  // FLASHCARDS

  const [cards, setCards] = useState([
    {
      question: 'What is HTML?',
      answer: 'HTML is used to structure webpages.',
    },
    {
      question: 'What is CSS?',
      answer: 'CSS is used for styling webpages.',
    },
    {
      question: 'What is JavaScript?',
      answer: 'JavaScript adds interactivity to webpages.',
    },
  ]);

  // CURRENT CARD INDEX

  const [currentIndex, setCurrentIndex] = useState(0);

  // SHOW ANSWER

  const [showAnswer, setShowAnswer] = useState(false);

  // MODAL

  const [modalVisible, setModalVisible] = useState(false);

  // INPUTS

  const [newQuestion, setNewQuestion] = useState('');

  const [newAnswer, setNewAnswer] = useState('');

  // CURRENT CARD

  const currentCard = cards[currentIndex];

  // FLIP ANIMATION

  const animatedValue = useRef(
    new Animated.Value(0)
  ).current;

  const frontInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontAnimatedStyle = {
    transform: [{ rotateY: frontInterpolate }],
  };

  const backAnimatedStyle = {
    transform: [{ rotateY: backInterpolate }],
  };

  // FLIP CARD

  const flipCard = () => {

    if (showAnswer) {

      Animated.spring(animatedValue, {
        toValue: 0,
        friction: 8,
        tension: 10,
        useNativeDriver: true,
      }).start();

      setShowAnswer(false);

    } else {

      Animated.spring(animatedValue, {
        toValue: 180,
        friction: 8,
        tension: 10,
        useNativeDriver: true,
      }).start();

      setShowAnswer(true);
    }
  };

  // RESET FLIP

  const resetFlip = () => {

    animatedValue.setValue(0);

    setShowAnswer(false);
  };

  // NEXT CARD

  const nextCard = () => {

    if (currentIndex < cards.length - 1) {

      setCurrentIndex(currentIndex + 1);

      resetFlip();
    }
  };

  // PREVIOUS CARD

  const previousCard = () => {

    if (currentIndex > 0) {

      setCurrentIndex(currentIndex - 1);

      resetFlip();
    }
  };

  // ADD FLASHCARD

  const addFlashcard = () => {

    if (!newQuestion || !newAnswer) {
      return;
    }

    const newCard = {
      question: newQuestion,
      answer: newAnswer,
    };

    setCards([...cards, newCard]);

    setNewQuestion('');

    setNewAnswer('');

    setModalVisible(false);
  };

  return (

    <View style={styles.container}>

      {/* TITLE */}

      <Text style={styles.title}>
        Flashcard Quiz App
      </Text>

      {/* CARD */}

      <View style={styles.cardContainer}>

        {/* FRONT SIDE */}

        <Animated.View
          style={[
            styles.card,
            styles.cardFront,
            frontAnimatedStyle,
          ]}
        >

          <Text style={styles.question}>
            {currentCard.question}
          </Text>

          <TouchableOpacity
            style={styles.showButton}
            onPress={flipCard}
          >

            <Text style={styles.buttonText}>
              Show Answer
            </Text>

          </TouchableOpacity>

        </Animated.View>

        {/* BACK SIDE */}

        <Animated.View
          style={[
            styles.card,
            styles.cardBack,
            backAnimatedStyle,
          ]}
        >

          <Text style={styles.answer}>
            {currentCard.answer}
          </Text>

          <TouchableOpacity
            style={styles.showButton}
            onPress={flipCard}
          >

            <Text style={styles.buttonText}>
              Hide Answer
            </Text>

          </TouchableOpacity>

        </Animated.View>

      </View>

      {/* NAVIGATION BUTTONS */}

      <View style={styles.navigation}>

        <TouchableOpacity
          style={styles.navButton}
          onPress={previousCard}
        >

          <Text style={styles.buttonText}>
            Previous
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={nextCard}
        >

          <Text style={styles.buttonText}>
            Next
          </Text>

        </TouchableOpacity>

      </View>

      {/* ADD FLASHCARD BUTTON */}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setModalVisible(true)}
      >

        <Text style={styles.buttonText}>
          Add Flashcard
        </Text>

      </TouchableOpacity>

      {/* MODAL */}

      <Modal
        visible={modalVisible}
        animationType="slide"
      >

        <View style={styles.modalContainer}>

          <Text style={styles.modalTitle}>
            Add Flashcard
          </Text>

          <TextInput
            placeholder="Enter Question"
            style={styles.input}
            value={newQuestion}
            onChangeText={setNewQuestion}
          />

          <TextInput
            placeholder="Enter Answer"
            style={styles.input}
            value={newAnswer}
            onChangeText={setNewAnswer}
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={addFlashcard}
          >

            <Text style={styles.buttonText}>
              Save
            </Text>

          </TouchableOpacity>

        </View>

      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    paddingTop: 80,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 40,
  },

  cardContainer: {
    width: 320,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cardFront: {
    position: 'absolute',
    backfaceVisibility: 'hidden',
  },

  cardBack: {
    backfaceVisibility: 'hidden',
  },

  card: {
    width: 320,
    height: 250,
    backgroundColor: 'white',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    elevation: 5,
  },

  question: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  answer: {
    fontSize: 22,
    color: 'green',
    textAlign: 'center',
  },

  showButton: {
    marginTop: 30,
    backgroundColor: '#4a90e2',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },

  navigation: {
    flexDirection: 'row',
    marginTop: 40,
    gap: 20,
  },

  navButton: {
    backgroundColor: '#333',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  addButton: {
    marginTop: 30,
    backgroundColor: 'green',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },

  modalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    backgroundColor: 'white',
  },

  saveButton: {
    backgroundColor: 'green',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

});