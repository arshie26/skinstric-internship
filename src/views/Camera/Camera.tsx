"use client"

import Navbar from '@/components/Navbar/Navbar';
import { Controls } from '../../components/Controls/Controls';
import { useCameraContext } from '../../redux/camera-context';

const Camera = () => {

  const { ready } = useCameraContext();

  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <Controls />
      <Navbar section="ANALYSIS" light={ready} />

      <div className={`absolute inset-x-0 bottom-24 px-4 text-center text-sm uppercase ${ready ? "text-white" : "text-ink"}`}>
        <p>To get better results make sure to have</p>
        <p className="mt-4">◇ Neutral expression ◇ Frontal pose ◇ Adequate lighting</p>
      </div>
    </main>
  );
};

export default Camera;
