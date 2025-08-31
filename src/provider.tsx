import * as React from 'react';
import { PortalBackground, PortalHost, PortalProvider } from './portal';

export type ModalicProviderProps = {
  children: React.ReactNode;
};

export const ModalicProvider = ({ children }: ModalicProviderProps) => {
  return (
    <PortalProvider>
      <PortalBackground>{children}</PortalBackground>
      <PortalHost name="modal" />
    </PortalProvider>
  );
};
