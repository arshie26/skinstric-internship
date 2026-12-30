"use client"

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
  RefObject,
  useRef,
} from 'react';

interface CameraContextType {
  videoRef: RefObject<HTMLVideoElement | null>;
  photo: string;
  setPhoto: Dispatch<SetStateAction<string>>;
  ready: boolean;
  setReady: Dispatch<SetStateAction<boolean>>;
  error: string;
  setError: Dispatch<SetStateAction<string>>;
}

const CameraContext = createContext<
  CameraContextType | undefined
>(undefined);

export const CameraProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [photo, setPhoto] = useState<string>("");
  const [ready, setReady] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const videoRef = useRef<HTMLVideoElement>(null);

  const contextValue = {
    videoRef,
    photo,
    setPhoto,
    ready,
    setReady,
    error,
    setError,
  };

  return (
    <CameraContext.Provider value={contextValue}>
      {children}
    </CameraContext.Provider>
  );
};

export const useCameraContext = (): CameraContextType => {
  const context = useContext(CameraContext);
  if (context === undefined) {
    throw new Error(
      'useCameraContext must be used within a CameraProvider'
    );
  }
  return context;
};
