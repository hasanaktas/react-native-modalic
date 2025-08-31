/* eslint-disable react-native/no-inline-styles */
import * as React from 'react';
import { View, Button, useWindowDimensions } from 'react-native';

import { Modalic, ModalicProvider } from 'react-native-modalic';

export default function App() {
  return (
    <ModalicProvider>
      <Example />
    </ModalicProvider>
  );
}

const Example = () => {
  const [isOpenFullScreenModal, setIsOpenFullScreenModal] =
    React.useState(false);
  const [isOpenBaseModal, setIsOpenBaseModal] = React.useState(false);

  const { height: deviceHeight } = useWindowDimensions();
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Button
        title="Show Base Modal"
        onPress={() => setIsOpenBaseModal(true)}
      />
      <Button
        title="Show FullScreen Modal"
        onPress={() => setIsOpenFullScreenModal(true)}
      />

      {/* Example Base */}
      <Modalic
        onClose={() => setIsOpenBaseModal(false)}
        open={isOpenBaseModal}
        style={{
          height: deviceHeight / 2,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Button
          title="Close Base Modal"
          onPress={() => setIsOpenBaseModal(false)}
        />
      </Modalic>

      {/* Example FullScreen */}
      <Modalic
        onClose={() => setIsOpenFullScreenModal(false)}
        open={isOpenFullScreenModal}
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Button
          title="Close FullScreen Modal"
          onPress={() => setIsOpenFullScreenModal(false)}
        />
        <Button
          title="Open Base Modal"
          onPress={() => setIsOpenBaseModal(true)}
        />
      </Modalic>
    </View>
  );
};
