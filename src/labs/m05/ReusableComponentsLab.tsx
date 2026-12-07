import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import AppButton from '../../components/AppButton';
import Card from '../../components/Card';
import ListItem from '../../components/ListItem';
import { initialListings } from '../../data/marketplace';

// Provided integration content. Implement the three component files, not this preview.
export default function ReusableComponentsLab() {
  const [count, setCount] = useState(0);
  const [feedback, setFeedback] = useState('No row selected.');
  return <ScrollView contentContainerStyle={styles.screen}>
    <Text accessibilityLiveRegion="polite">Callbacks: {count}</Text>
    <AppButton label="Add one" onPress={() => setCount(current => current + 1)} />
    <AppButton label="Reset counter" variant="secondary" onPress={() => setCount(0)} />
    <AppButton label="Disabled action" disabled onPress={() => setCount(current => current + 100)} />
    {initialListings.slice(0, 2).map(item => <Card key={item.id} image={item.image} title={item.title} subtitle={item.price} />)}
    <Text accessibilityLiveRegion="polite">{feedback}</Text>
    <ListItem title="Chair seller" subtitle="A long, multi-line preview description that must wrap next to the fixed-size product image." image={initialListings[0].image} onPress={() => setFeedback('Chair seller selected.')} />
    <ListItem title="My Messages" icon="mail-outline" onPress={() => setFeedback('Messages selected.')} />
    <ListItem title="Text-only row" />
  </ScrollView>;
}
const styles = StyleSheet.create({ screen: { padding: 24, gap: 16 } });
