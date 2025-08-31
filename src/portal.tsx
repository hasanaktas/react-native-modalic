import * as React from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';

type PortalItem = {
  key: string;
  node: React.ReactNode;
  hostName: string;
  onClose?: () => void;
};

type PortalContextValue = {
  mount: (
    key: string,
    node: React.ReactNode,
    hostName: string,
    onClose?: () => void
  ) => void;
  update: (key: string, node: React.ReactNode) => void;
  unmount: (key: string) => void;
  portals: PortalItem[];
  topPortalKey?: string;
};

const PortalContext = React.createContext<PortalContextValue | null>(null);

export const PortalProvider = ({ children }: { children: React.ReactNode }) => {
  const [portals, setPortals] = React.useState<PortalItem[]>([]);

  const mount = (
    key: string,
    node: React.ReactNode,
    hostName: string,
    onClose?: () => void
  ) => {
    setPortals((prev) => [...prev, { key, node, hostName, onClose }]);
  };

  const update = (key: string, node: React.ReactNode) => {
    setPortals((prev) => prev.map((p) => (p.key === key ? { ...p, node } : p)));
  };

  const unmount = (key: string) => {
    setPortals((prev) => prev.filter((p) => p.key !== key));
  };

  const topPortalKey = portals[portals.length - 1]?.key;

  React.useEffect(() => {
    if (!topPortalKey) return;

    const topPortal = portals.find((p) => p.key === topPortalKey);

    if (!topPortal) {
      return;
    }

    const backAction = () => {
      topPortal.onClose?.();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [topPortalKey, portals]);

  return (
    <PortalContext
      value={{
        mount,
        update,
        unmount,
        portals,
        topPortalKey,
      }}
    >
      {children}
    </PortalContext>
  );
};

export const usePortal = () => {
  const context = React.useContext(PortalContext);
  if (!context) throw new Error('usePortal must be inside PortalProvider');

  return context;
};
export const PortalHost = ({ name }: { name: string }) => {
  const { portals, topPortalKey } = usePortal();

  const hostPortals = portals.filter((p) => p.hostName === name);

  return (
    <>
      {hostPortals.map((p) => {
        const isTopMost = p.key === topPortalKey;
        return (
          <View
            key={p.key}
            style={styles.nodeContainer}
            accessibilityElementsHidden={!isTopMost}
            importantForAccessibility={
              isTopMost ? 'auto' : 'no-hide-descendants'
            }
            pointerEvents={isTopMost ? 'auto' : 'none'}
          >
            {p.node}
          </View>
        );
      })}
    </>
  );
};

type PortalProps = {
  children: React.ReactNode;
  hostName?: string;
  onClose?: () => void;
};

export const Portal = ({
  children,
  hostName = 'root',
  onClose,
}: PortalProps) => {
  const { mount, update, unmount } = usePortal();
  const key = React.useId();

  React.useEffect(() => {
    mount(key, children, hostName, onClose);
    return () => unmount(key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    update(key, children);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [children]);

  return null;
};

export const PortalBackground = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { portals } = usePortal();
  const topPortalActive = portals.length ? true : false;

  return (
    <View
      style={styles.portalBackground}
      accessibilityElementsHidden={topPortalActive}
      importantForAccessibility={
        topPortalActive ? 'no-hide-descendants' : 'auto'
      }
      pointerEvents={topPortalActive ? 'none' : 'auto'}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  nodeContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  portalBackground: {
    flex: 1,
  },
});
