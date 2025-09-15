import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigation';
import { ScrollView } from 'react-native-gesture-handler';
import { FlatList } from 'react-native';
import RenderItem from '../ui/RenderItem';
import { useState } from 'react';
import {
  dummyTickets,
  dummyEncroachments,
  dummyOvergrownTrees,
  allTickets,
} from '../../utils/data';
import DropDownPicker from 'react-native-dropdown-picker';
import { filterByStatus, searchTickets } from '../../utils/filters';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home' | 'pothole' | 'OverGrown' | 'encreachment'
>;

function Home() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [search, setsearch] = useState('');
  const [tickets, settickets] = useState(allTickets);

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    {label:'All',value:'all'},
    { label: 'Open', value: 'Open' },
    { label: 'In Progress', value: 'In Progress' },
    { label: 'Closed', value: 'Closed' },
  ]);

  return (
    <SafeAreaProvider style={styles.container}>
      <View
        style={{
          padding: 10,
    
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <TextInput
          style={{
            borderColor: '#1e1c1cff',
            borderWidth: 0.2,
            flex: 1,
            marginRight: 10,
            borderRadius: 25,
            padding: 5,
            height: 45,
            backgroundColor: 'white',
            paddingLeft: 20,
            color: 'black',
          }}
          placeholder=" Search..."
          onChangeText={text => setsearch(text)}
          onSubmitEditing={() => settickets(searchTickets(allTickets,search))}
          placeholderTextColor="#252525ff"
        />
        <View style={styles.filterContainer}>
          <DropDownPicker
            style={{
              height: 50,
              borderColor: 'white',
              borderWidth: 1,
              borderRadius: 50
            }}
            open={open}
            value={value}
            items={items}
            setOpen={setOpen}
            setValue={setValue}
            setItems={setItems}
            placeholder="Select a language"
            onChangeValue={value => settickets(filterByStatus(allTickets,value))}
          />
        </View>
      </View>
      <ScrollView
        style={{ backgroundColor: '#f1f1f1ff' , marginBottom:10}}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      >
        <View style={styles.cardContainer}>
          <Pressable style={styles.card} onPress={() => settickets(allTickets)}>
            <Text style={styles.text}>All</Text>
          </Pressable>

          <Pressable
            style={styles.card}
            onPress={() => settickets(dummyTickets)}
          >
            <Text style={styles.text}>Pot Holes</Text>
          </Pressable>

          <Pressable
            style={styles.card}
            onPress={() => settickets(dummyOvergrownTrees)}
          >
            <Text style={styles.text}>Overgrown Trees</Text>
          </Pressable>

          <Pressable
            style={styles.card}
            onPress={() => settickets(dummyEncroachments)}
          >
            <Text style={styles.text}>Encroachment</Text>
          </Pressable>
        </View>
      </ScrollView>
      <FlatList
        data={tickets}
        renderItem={({ item }) => <RenderItem item={item} />}
        keyExtractor={item => item.ticket_id.toString()}
      />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f1f1ff',
  },
  card: {
    height: 38,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#7d7b7bff',
    borderRadius: 40,
    borderWidth: 0.1,
    zIndex: 2,
  },
  cardContainer: {
    gap: 10,
    paddingHorizontal: 15,
    flexDirection: 'row',
    paddingBottom: 12,
  },
  image: {
    width: '100%',
    height: '80%',
  },
  text: {
    width: '100%',
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 16,
    color: 'white',
  },
  filterContainer:{
    flex:1,
    borderRadius:50,
    paddingHorizontal:5,
    backgroundColor:'white',
    borderColor:'#a69f9fff',
    alignItems:'center',
    justifyContent:'center',
    width:150,
  }
});

export default Home;
