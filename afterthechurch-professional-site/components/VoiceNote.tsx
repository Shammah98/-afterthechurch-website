"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";

// Convert WebM-only browsers' recordings locally to the existing WAV upload format.
async function recordingFile(blob: Blob) {
  if (blob.type.startsWith("audio/mp4")) {
    return new File([blob], "story.m4a", { type: "audio/mp4" });
  }
  const context = new OfflineAudioContext(1, 1, 16000);
  const audio = await context.decodeAudioData(await blob.arrayBuffer());
  const samples = audio.getChannelData(0);
  const data = new DataView(new ArrayBuffer(44 + samples.length * 2));
  const tag = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) data.setUint8(offset + i, s.charCodeAt(i));
  };
  tag(0, "RIFF");
  data.setUint32(4, data.byteLength - 8, true);
  tag(8, "WAVEfmt ");
  data.setUint32(16, 16, true);
  data.setUint16(20, 1, true);
  data.setUint16(22, 1, true);
  data.setUint32(24, audio.sampleRate, true);
  data.setUint32(28, audio.sampleRate * 2, true);
  data.setUint16(32, 2, true);
  data.setUint16(34, 16, true);
  tag(36, "data");
  data.setUint32(40, samples.length * 2, true);
  samples.forEach((v, i) => data.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true));
  return new File([data.buffer], "story.wav", { type: "audio/wav" });
}

export default function VoiceNote({ onReady, onLock, disabled }: {
  onReady: (file: File) => void;
  onLock: (locked: boolean) => void;
  disabled: boolean;
}) {
  const [phase, setPhase] = useState("idle");
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(0);
  const active = useRef<MediaRecorder | null>(null);
  const ticket = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    function release() {
      ticket.current++;
      window.clearInterval(timer.current);
      active.current?.stream.getTracks().forEach(t => t.stop());
      active.current = null;
    }
    function leave() { release(); setPhase("idle"); onLock(false); }
    window.addEventListener("pagehide", leave);
    return () => { window.removeEventListener("pagehide", leave); release(); };
  }, [onLock]);

  async function start() {
    const id = ++ticket.current;
    setError("");
    setPhase("waiting");
    onLock(true);
    let stream: MediaStream | undefined;
    const release = () => stream?.getTracks().forEach(t => t.stop());
    function finish(message = "") {
      if (id !== ticket.current) return;
      ticket.current++;
      window.clearInterval(timer.current);
      release();
      active.current = null;
      setPhase("idle");
      onLock(false);
      setError(message);
    }
    try {
      const type = ["audio/mp4", "audio/webm;codecs=opus", "audio/ogg;codecs=opus"].find(t => MediaRecorder.isTypeSupported(t));
      if (!type) throw new Error();
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (id !== ticket.current) return release();
      const recorder = new MediaRecorder(stream, { mimeType: type, audioBitsPerSecond: 64000 });
      active.current = recorder;
      const chunks: Blob[] = [];
      recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      recorder.onerror = () => finish("Recording failed. Try again or upload audio.");
      recorder.onstop = async () => {
        if (id !== ticket.current) return;
        window.clearInterval(timer.current);
        release();
        setPhase("preparing");
        try {
          if (!chunks.length) throw new Error();
          const file = await recordingFile(new Blob(chunks, { type }));
          if (id === ticket.current) onReady(file);
          finish();
        } catch { finish("Couldn’t prepare the recording. Try again or upload audio."); }
      };
      recorder.start();
      setSeconds(0);
      setPhase("recording");
      const began = Date.now();
      timer.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - began) / 1000);
        setSeconds(elapsed);
        if (elapsed >= 600 && recorder.state === "recording") recorder.stop();
      }, 1000);
    } catch { finish("Microphone unavailable. Check browser permissions, type below or upload audio."); }
  }

  const recording = phase === "recording";
  return <>
    <button type="button" className="button primary" disabled={disabled || phase === "preparing"}
      onClick={() => {
        if (phase === "waiting") { ticket.current++; setPhase("idle"); onLock(false); }
        else if (recording) { if (active.current?.state === "recording") active.current.stop(); }
        else void start();
      }}>
      {recording ? <Square size={17} fill="currentColor" /> : <Mic size={18} />}
      {recording ? "Stop · " + Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0")
        : phase === "waiting" ? "Cancel mic request" : phase === "preparing" ? "Preparing…" : "Record voice"}
    </button>
    {error && <span role="alert">{error}</span>}
  </>;
}
