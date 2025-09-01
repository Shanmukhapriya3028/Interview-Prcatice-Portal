import React, { useRef, useState } from "react";

export default function Recorder() {
  const [recording, setRecording] = useState(false);
  const [videoURL, setVideoURL] = useState("");
  const [feedback, setFeedback] = useState(null);
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunks = useRef([]);

  const startRecording = async () => {
    try {
      // Get user media (camera + mic)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      // Show live preview
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunks.current, { type: "video/webm" });
        chunks.current = [];
        const url = URL.createObjectURL(blob);
        setVideoURL(url);

        // Stop live preview and show playback
        if (videoRef.current) {
          videoRef.current.srcObject = null;
          videoRef.current.src = url;
          videoRef.current.controls = true;
          videoRef.current.play();
        }

        // Upload recording to backend
        const formData = new FormData();
        formData.append("file", blob); // matches upload.single("file") in backend
        formData.append("userId", "12345"); // replace dynamically
        formData.append("jobTitle", "ML Engineer"); // replace dynamically
        formData.append("transcript", "This is my spoken response..."); // replace with actual transcript if available

        try {
          const res = await fetch("http://localhost:5000/api/interview/save-practice", {
            method: "POST",
            body: formData,
          });
          const data = await res.json();
          console.log("Backend response:", data);
          setFeedback(data); // display feedback
        } catch (err) {
          console.error("Upload error:", err);
        }
      };

      mediaRecorder.start();
      setRecording(true);
    } catch (err) {
      console.error("Error accessing camera/mic:", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Video/Audio Practice & Feedback</h2>

      {/* Live preview / playback */}
      <video ref={videoRef} autoPlay muted className="w-full rounded mb-4" />

      {/* Start / Stop buttons */}
      {!recording ? (
        <button
          onClick={startRecording}
          className="bg-green-500 text-white px-4 py-2 rounded mr-2"
        >
          🎥 Start Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="bg-red-500 text-white px-4 py-2 rounded mr-2"
        >
          ⏹ Stop Recording
        </button>
      )}

      {/* Playback recorded video */}
      {videoURL && (
        <div className="mt-4">
          <video src={videoURL} controls className="w-full rounded" />
        </div>
      )}

      {/* Display personalized AI feedback */}
      {feedback && feedback.metrics && (
        <div className="mt-4 p-4 border rounded bg-gray-100">
          <h3 className="font-semibold mb-2">Personalized Feedback</h3>
          <p><b>Confidence:</b> {feedback.metrics.confidence}</p>
          <p><b>WPM:</b> {feedback.metrics.wpm}</p>
          <p><b>Filler Count:</b> {feedback.metrics.fillerCount}</p>
          <p><b>Eye Contact:</b> {feedback.metrics.eyeContactScore}</p>
          <p><b>Posture:</b> {feedback.metrics.postureScore}</p>
          <p><b>Suggestions:</b><br />{feedback.feedback.split("\n").map((line, idx) => (
            <span key={idx}>{line}<br /></span>
          ))}</p>
        </div>
      )}
    </div>
  );
}
