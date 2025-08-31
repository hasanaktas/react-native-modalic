/* eslint-disable react-native/no-inline-styles */
import * as React from 'react';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
  type EntryOrExitLayoutType,
} from 'react-native-reanimated';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { Portal } from './portal';

export type ModalicEnteringOrExitingAnimation = (
  duration: number
) => EntryOrExitLayoutType;

export type ModalicProps = {
  open: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  animationDuration?: number;
  style?: ViewStyle;
  enteringAnimation?: ModalicEnteringOrExitingAnimation;
  exitingAnimation?: ModalicEnteringOrExitingAnimation;
  backdrop?: {
    enteringAnimation?: ModalicEnteringOrExitingAnimation;
    exitingAnimation?: ModalicEnteringOrExitingAnimation;
    style?: ViewStyle;
  };
};

export const Modalic = ({
  open,
  onClose,
  children,
  animationDuration = 400,
  style,
  backdrop,
  enteringAnimation,
  exitingAnimation,
}: ModalicProps) => {
  const [portalVisible, setPortalVisible] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setPortalVisible(true);
    } else {
      setTimeout(() => {
        setPortalVisible(false);
      }, animationDuration);
    }
  }, [open, animationDuration]);
  return (
    <>
      {portalVisible && (
        <Portal hostName="modal" onClose={onClose}>
          {open && (
            <>
              <View
                style={[
                  StyleSheet.absoluteFillObject,
                  {
                    justifyContent: 'flex-end',
                  },
                ]}
              >
                <Animated.View
                  entering={
                    backdrop?.enteringAnimation?.(animationDuration) ||
                    FadeIn.duration(animationDuration)
                  }
                  exiting={
                    backdrop?.exitingAnimation?.(animationDuration) ||
                    FadeOut.duration(animationDuration)
                  }
                  style={[
                    StyleSheet.absoluteFillObject,
                    {
                      zIndex: 1000,
                      backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    },
                    backdrop?.style,
                  ]}
                />

                <Animated.View
                  entering={
                    enteringAnimation?.(animationDuration) ||
                    SlideInDown.duration(animationDuration)
                  }
                  exiting={
                    exitingAnimation?.(animationDuration) ||
                    SlideOutDown.duration(animationDuration)
                  }
                  style={[
                    {
                      zIndex: 1001,
                      backgroundColor: '#fff',
                    },
                    style,
                  ]}
                >
                  {children}
                </Animated.View>
              </View>
            </>
          )}
        </Portal>
      )}
    </>
  );
};
