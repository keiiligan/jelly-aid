import { useEffect, useRef, useState } from "react";

const words = [
  {
    word: "HELLO",
    how: "Put a flat hand near your forehead, like a salute, then move it outward.",
  },
  {
    word: "THANK YOU",
    how: "Touch your chin with your fingertips, then move your hand forward and down.",
  },
  {
    word: "I LOVE YOU",
    how: "Hold up your thumb, index finger and pinky. Keep the other two fingers down.",
  },
  {
    word: "YES",
    how: "Make a fist and nod it up and down, like a head nodding.",
  },
  {
    word: "NO",
    how: "Extend your index and middle fingers, then snap them down onto your thumb.",
  },
];

function stopStream(stream) {
  if (stream) stream.getTracks().forEach((track) => track.stop());
}

function Camera() {
  const video = useRef(null);
  const [isOn, setIsOn] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(words[0]);

  useEffect(() => {
    const element = video.current;
    return () => stopStream(element.srcObject);
  }, []);

  async function startCamera() {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (!video.current) return stopStream(stream);
      video.current.srcObject = stream;
      setIsOn(true);
    } catch {
      setError(
        "Could not open the camera. Allow camera access and close other apps that are using it.",
      );
    }
  }

  function stopCamera() {
    stopStream(video.current.srcObject);
    video.current.srcObject = null;
    setIsOn(false);
  }

  return (
    <main className="mx-auto max-w-3xl animate-text-in space-y-4 p-4 pb-30 md:pt-25 md:pb-6">
      <section className="rounded-[20px] bg-white p-4 shadow-md md:p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h1 className="text-xl font-bold md:text-2xl">
            Sign Language Camera
          </h1>
          <button
            type="button"
            onClick={isOn ? stopCamera : startCamera}
            className="cursor-pointer rounded-full bg-jelly-navy px-5 py-2 font-bold text-white transition hover:bg-jelly-blue"
          >
            {isOn ? "Stop" : "Start"}
          </button>
        </div>

        <div className="relative overflow-hidden rounded-[20px] border border-black bg-jelly-pale">
          <video
            ref={video}
            autoPlay
            playsInline
            muted
            className="aspect-3/4 w-full -scale-x-100 object-cover md:aspect-video"
          />
          {isOn ? (
            <p className="absolute inset-x-0 bottom-4 text-center text-2xl font-bold text-white text-shadow-lg">
              Try signing: {selected.word}
            </p>
          ) : (
            <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-jelly-navy">
              {error ||
                "Press Start to practice signing. Your video stays on your device."}
            </p>
          )}
        </div>
      </section>

      <section className="rounded-[20px] bg-white p-5 shadow-md">
        <h2 className="font-bold">Practice words</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {words.map((item) => (
            <button
              key={item.word}
              type="button"
              onClick={() => setSelected(item)}
              className={`cursor-pointer rounded-full border-2 border-jelly-navy px-4 py-1.5 text-sm font-bold transition ${
                item.word === selected.word
                  ? "bg-jelly-navy text-white"
                  : "text-jelly-navy hover:bg-jelly-pale"
              }`}
            >
              {item.word}
            </button>
          ))}
        </div>
        <p className="mt-4">
          <span className="font-bold">How to sign {selected.word}:</span>{" "}
          {selected.how}
        </p>
      </section>
    </main>
  );
}

export default Camera;
