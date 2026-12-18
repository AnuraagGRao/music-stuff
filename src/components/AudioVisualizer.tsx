import { useEffect, useRef, useState } from 'react';

interface AudioVisualizerProps {
  audioElement: HTMLAudioElement | null;
  isPlaying: boolean;
  height?: number;
  barCount?: number;
  barColor?: string;
  className?: string;
}

// Global WeakMap to guarantee createMediaElementSource is called exactly once per audio element
const audioNodeMap = new WeakMap<
  HTMLAudioElement,
  { ctx: AudioContext; analyser: AnalyserNode; source: MediaElementAudioSourceNode }
>();

function getOrCreateAudioNodes(element: HTMLAudioElement) {
  if (audioNodeMap.has(element)) {
    return audioNodeMap.get(element)!;
  }
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  const ctx = new AudioCtx();
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;
  const source = ctx.createMediaElementSource(element);
  source.connect(analyser);
  analyser.connect(ctx.destination);
  const nodes = { ctx, analyser, source };
  audioNodeMap.set(element, nodes);
  return nodes;
}

export default function AudioVisualizer({
  audioElement,
  isPlaying,
  height = 60,
  barCount = 40,
  barColor = 'rgba(16, 185, 129, 0.8)',
  className = '',
}: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const animationRef = useRef<number | undefined>(undefined);

  // Initialize audio context and analyser safely without re-creating nodes
  useEffect(() => {
    if (!audioElement) return;

    try {
      const nodes = getOrCreateAudioNodes(audioElement);
      if (nodes) {
        if (nodes.ctx.state === 'suspended' && isPlaying) {
          nodes.ctx.resume().catch(() => {});
        }
        setAnalyser(nodes.analyser);
      }
    } catch (error) {
      console.warn('Audio visualization not supported:', error);
    }
  }, [audioElement, isPlaying]);

  // Animation loop
  useEffect(() => {
    if (!analyser || !canvasRef.current || !isPlaying) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      if (!isPlaying) return;
      
      animationRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const barWidth = canvas.width / barCount;
      const spacing = barWidth * 0.2;
      const actualBarWidth = barWidth - spacing;

      for (let i = 0; i < barCount; i++) {
        // Sample frequency data evenly across the spectrum
        const dataIndex = Math.floor((i / barCount) * bufferLength);
        const value = dataArray[dataIndex];
        const barHeight = (value / 255) * canvas.height;

        const x = i * barWidth;
        const y = canvas.height - barHeight;

        ctx.fillStyle = barColor;
        ctx.fillRect(x, y, actualBarWidth, barHeight);
      }
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [analyser, isPlaying, barCount, barColor, height]);

  // Keep the visualizer still while playback is paused.
  useEffect(() => {
    if (isPlaying || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = barColor;
    ctx.globalAlpha = 0.25;
    const barWidth = canvas.width / barCount;
    const spacing = barWidth * 0.2;
    const barHeight = Math.max(2, canvas.height * 0.06);

    for (let i = 0; i < barCount; i++) {
      ctx.fillRect(i * barWidth, canvas.height - barHeight, barWidth - spacing, barHeight);
    };

    ctx.globalAlpha = 1;
  }, [isPlaying, barCount, barColor, height]);

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={height}
      className={`w-full rounded ${className}`}
      style={{ height: `${height}px` }}
    />
  );
}
