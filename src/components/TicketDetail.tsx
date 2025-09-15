import React from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const TicketDetail = () => {
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text
        style={{
          alignItems: 'center',
          fontSize: 24,
          fontWeight: 'bold',
          textAlign: 'center',
        }}
      >
        TicketDetail {'\n'}
        you are on right location
      </Text>
    </SafeAreaView>
  );
};

export default TicketDetail;
