import { useEffect, useRef, useState } from "react";
import { FilesetResolver, GestureRecognizer } from "@mediapipe/tasks-vision";

const signs = [
  {
    gesture: "Open_Palm",
    word: "HELLO",
    how: "Hold up an open hand with your palm facing the camera.",
  },
  {
    gesture: "ILoveYou",
    word: "I LOVE YOU",
    how: "Hold up your thumb, index finger and pinky. Keep the other two fingers down.",
  },
  {
    gesture: "Closed_Fist",
    word: "YES",
    how: "Hold up a closed fist. In real signing, you also nod it up and down.",
  },
  { gesture: "Thumb_Up", word: "GOOD", how: "Hold up a thumbs up." },
  {
    gesture: "Pointing_Up",
    word: "1",
    how: "Point your index finger up and keep the others down.",
  },
  {
    gesture: "Victory",
    word: "2",
    how: "Hold up your index and middle fingers in a V shape.",
  },
];

function loadRecognizer() {
  return FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm",
  ).then((vision) =>
    GestureRecognizer.createFromOptions(vision, {
      baseOptions: { modelAssetPath: "/models/gesture_recognizer.task" },
      runningMode: "VIDEO",
      numHands: 1,
    }),
  );
}

function stopStream(stream) {
  if (stream) stream.getTracks().forEach((track) => track.stop());
}

function drawHandBox(canvas, video, points) {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  if (!points) return;

  const xs = points.map((point) => point.x * canvas.width);
  const ys = points.map((point) => point.y * canvas.height);
  const left = Math.min(...xs) - 20;
  const top = Math.min(...ys) - 20;

  const pen = canvas.getContext("2d");
  pen.strokeStyle = "#39ff14";
  pen.lineWidth = 5;
  pen.strokeRect(
    left,
    top,
    Math.max(...xs) + 20 - left,
    Math.max(...ys) + 20 - top,
  );
}

function Camera() {
  const video = useRef(null);
  const canvas = useRef(null);
  const recognizer = useRef(null);
  const [status, setStatus] = useState("off");
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(signs[0]);
  const [detected, setDetected] = useState("");

  useEffect(() => {
    const element = video.current;
    return () => stopStream(element.srcObject);
  }, []);

  function detectHand() {
    if (!video.current || !video.current.srcObject) return;

    if (video.current.readyState >= 2) {
      const result = recognizer.current.recognizeForVideo(
        video.current,
        performance.now(),
      );
      drawHandBox(canvas.current, video.current, result.landmarks[0]);

      const gesture = result.gestures[0]?.[0].categoryName;
      const sign = signs.find((item) => item.gesture === gesture);
      setDetected(sign ? sign.word : "");
    }
    requestAnimationFrame(detectHand);
  }

  async function startCamera() {
    setError("");
    setStatus("loading");
    try {
      if (!recognizer.current) recognizer.current = await loadRecognizer();
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (!video.current) return stopStream(stream);
      video.current.srcObject = stream;
      setStatus("on");
      detectHand();
    } catch (problem) {
      console.error(problem);
      setStatus("off");
      setError(`Could not start: ${problem.message}`);
    }
  }

  function stopCamera() {
    stopStream(video.current.srcObject);
    video.current.srcObject = null;
    drawHandBox(canvas.current, video.current, null);
    setDetected("");
    setStatus("off");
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
            disabled={status === "loading"}
            onClick={status === "on" ? stopCamera : startCamera}
            className="cursor-pointer rounded-full bg-jelly-navy px-5 py-2 font-bold text-white transition hover:bg-jelly-blue disabled:opacity-50"
          >
            {status === "on" ? "Stop" : "Start"}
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
          <canvas
            ref={canvas}
            className="pointer-events-none absolute inset-0 size-full -scale-x-100 object-cover"
          />

          {status === "on" ? (
            <p className="absolute inset-x-0 bottom-4 text-center text-2xl font-bold text-white text-shadow-lg">
              {detected === selected.word
                ? `Correct! ${detected}`
                : `Try signing: ${selected.word}`}
            </p>
          ) : (
            <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-jelly-navy">
              {status === "loading"
                ? "Loading hand detection..."
                : error || "Press Start to practice signing."}
            </p>
          )}
        </div>
      </section>

      <section className="rounded-[20px] bg-white p-5 shadow-md">
        <p className="text-sm">Translation:</p>
        <p className="h-9 text-2xl font-bold">{detected || "..."}</p>

        <h2 className="mt-4 font-bold">Practice words</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {signs.map((item) => (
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
