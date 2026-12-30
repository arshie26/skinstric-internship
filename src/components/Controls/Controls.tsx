"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { IoAperture, IoCameraOutline } from 'react-icons/io5';
import ArrowButton from '../ArrowButton/ArrowButton';
import Loading from '../Loading/Loading';
import { useCameraContext } from '../../redux/camera-context';
import { toBase64 } from '../../utils/image';

export const Controls = () => {

  const { videoRef, photo, setPhoto, ready, setReady, error, setError } = useCameraContext();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();

  const takePicture = () => {
    console.log("Taking picture")
    const video = videoRef.current;
    if (video) {
      setPhoto(toBase64(video, video.videoWidth, video.videoHeight));
    }
  };

  const retake = () => {
    console.log("Retaking picture")
    setPhoto("");
    setError("");
  };

  const analyzePhoto = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await fetch("https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo", {
        method: "post",
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          "image": photo.split(",")[1]
        })
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const result = await response.json();
      console.log(result);
      localStorage.setItem("skinstricAnalysis", JSON.stringify(result.data));
      localStorage.removeItem("skinstricActual");
      router.push("/select");
    } catch {
      setError("We couldn't analyze that photo. Please try again.");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let stream: MediaStream;
    let hasLeft = false;

    const stopCamera = () => {
      stream?.getTracks().forEach((track) => track.stop());
    };

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        // you can leave the page while the browser is still asking for permission
        if (hasLeft) {
          stopCamera();
        } else if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch {
        setError("Camera access is blocked");
      }
    };
    startCamera();

    // turn the camera off and reset the page when you leave
    return () => {
      hasLeft = true;
      stopCamera();
      setReady(false);
      setPhoto("");
      setError("");
      setIsLoading(false);
    };
  }, [videoRef, setReady, setPhoto, setError]);

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 size-full -scale-x-100 object-cover"
        autoPlay
        playsInline
        muted
        onPlaying={() => setReady(true)}
      />

      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="Your photo" className="absolute inset-0 size-full -scale-x-100 object-cover" />
      ) : (
        <></>
      )}

      {ready ? (
        <></>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-paper">
          <IoAperture className="size-28" />
          <p className="mt-4 text-sm font-semibold uppercase">
            {error ? error : "Setting up camera ..."}
          </p>
        </div>
      )}

      {ready && !photo ? (
        <button className="absolute top-1/2 right-8 flex -translate-y-1/2 items-center gap-4 text-sm font-semibold text-white uppercase" onClick={takePicture}>
          Take picture
          <span className="flex size-16 items-center justify-center rounded-full bg-white text-2xl text-ink">
            <IoCameraOutline />
          </span>
        </button>
      ) : (
        <></>
      )}

      {photo ? (
        <>
          <p className="absolute inset-x-0 top-1/4 text-center text-sm font-semibold text-white uppercase">Great shot!</p>
          <p className="absolute inset-x-0 top-1/3 text-center text-sm text-white">{error}</p>
          <div className="absolute right-8 bottom-8">
            <ArrowButton label="Proceed" direction="right" onClick={analyzePhoto} light />
          </div>
        </>
      ) : (
        <></>
      )}

      <div className="absolute bottom-8 left-8">
        {photo ? (
          <ArrowButton label="Retake" onClick={retake} light />
        ) : (
          <ArrowButton label="Back" href="/result" light={ready} />
        )}
      </div>

      {isLoading ? (
        <div className="absolute inset-0 z-20 bg-paper">
          <Loading text="Preparing your analysis ..." />
        </div>
      ) : (
        <></>
      )}
    </>
  );
};
