import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play, SkipBack, SkipForward, Volume1, Volume2, VolumeX } from "lucide-react";

import { playlist, shufflePlaylist, type Track } from "@/lib/content";

// Minimal typings for the YouTube IFrame Player API (loaded at runtime, client only).
type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  loadVideoById(id: string): void;
  cueVideoById(id: string): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  setVolume(volume: number): void;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  destroy(): void;
};
type YTNamespace = {
  Player: new (
    el: HTMLElement,
    opts: {
      host?: string;
      width: number;
      height: number;
      videoId: string;
      playerVars: Record<string, number>;
      events: {
        onReady: () => void;
        onStateChange: (e: { data: number }) => void;
        onError: () => void;
      };
    },
  ) => YTPlayer;
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;
function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        resolve(window.YT!);
      };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    });
  }
  return apiPromise;
}

const STATE_ENDED = 0;
const STATE_PLAYING = 1;
const STATE_PAUSED = 2;

// 83 -> "1:23". Unknown length (before YouTube has loaded the song) -> "-:--".
const clock = (sec: number) => {
  if (!(sec > 0)) return sec === 0 ? "0:00" : "-:--";
  const t = Math.floor(sec);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

export function MusicPlayer() {
  const [queue, setQueue] = useState<Track[] | null>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(70);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);

  const hostRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const queueRef = useRef<Track[]>([]);
  const indexRef = useRef(0);
  const userPausedRef = useRef(false);
  const errorStreakRef = useRef(0);
  const volumeRef = useRef(70);
  const mutedRef = useRef(false);
  const readyRef = useRef(false);
  const startRef = useRef<(() => void) | null>(null);
  const gestureRef = useRef(false);
  // Set when the visitor presses Play before the YouTube player has finished loading.
  const wantPlayRef = useRef(false);

  // Player methods only exist after onReady; calling them earlier throws.
  const ready = () => (readyRef.current ? playerRef.current : null);

  // When sound is blocked, YouTube starts the song silently (auto-muted). After any visitor
  // click/key press, put the sound back unless the visitor muted it themselves.
  const restoreSound = useCallback(() => {
    const p = readyRef.current ? playerRef.current : null;
    if (!p || !gestureRef.current) return;
    p.setVolume(volumeRef.current);
    if (!mutedRef.current && p.isMuted()) p.unMute();
  }, []);

  // New random order on every page load (in an effect so server and client markup match).
  useEffect(() => {
    const q = shufflePlaylist(playlist);
    queueRef.current = q;
    setQueue(q);
  }, []);

  const goTo = useCallback((i: number) => {
    const q = queueRef.current;
    if (!q.length) return;
    const next = (i + q.length) % q.length;
    indexRef.current = next;
    setIndex(next);
    setTime(0);
    setDuration(0);
    userPausedRef.current = false;
    if (readyRef.current) playerRef.current?.loadVideoById(q[next]!.youtubeId);
  }, []);

  // Create the hidden YouTube player once the queue exists. Nothing plays until the
  // visitor presses Play: the player is only loaded (after the page is idle) so Play
  // responds straight away.
  useEffect(() => {
    if (!queue || !hostRef.current) return;
    let cancelled = false;
    const mount = document.createElement("div");
    hostRef.current.appendChild(mount);

    const create = () =>
      loadYouTubeApi().then((YT) => {
        if (cancelled) return;
        playerRef.current = new YT.Player(mount, {
          host: "https://www.youtube-nocookie.com",
          width: 200,
          height: 200,
          videoId: queue[0]!.youtubeId,
          playerVars: { autoplay: 0, controls: 0, disablekb: 1, playsinline: 1, rel: 0, fs: 0, iv_load_policy: 3 },
          events: {
            onReady: () => {
              readyRef.current = true;
              const p = playerRef.current;
              if (!p) return;
              p.setVolume(volumeRef.current);
              if (mutedRef.current) p.mute();
              const want = queueRef.current[indexRef.current]!.youtubeId;
              if (!wantPlayRef.current) {
                // Previous/Next was used before loading finished: line that song up, silently.
                if (indexRef.current !== 0) p.cueVideoById(want);
                return;
              }
              // Play (or Next) was pressed while the player was still loading.
              wantPlayRef.current = false;
              if (indexRef.current !== 0) p.loadVideoById(want);
              else p.playVideo();
            },
            onStateChange: (e) => {
              if (e.data === STATE_PLAYING) {
                errorStreakRef.current = 0;
                setFailed(false);
                setPlaying(true);
                restoreSound();
              } else if (e.data === STATE_PAUSED) {
                setPlaying(false);
              } else if (e.data === STATE_ENDED) {
                goTo(indexRef.current + 1);
              }
            },
            onError: () => {
              // Skip songs that can't be embedded; stop if every song fails.
              errorStreakRef.current += 1;
              if (errorStreakRef.current < queueRef.current.length) goTo(indexRef.current + 1);
              else setFailed(true);
            },
          },
        });
      });

    // Load YouTube once the page has settled, or right away if Play is pressed first.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2000));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const idleId = idle(() => void create(), { timeout: 4000 });
    startRef.current = () => {
      cancelIdle(idleId);
      void create();
    };

    return () => {
      cancelled = true;
      cancelIdle(idleId);
      startRef.current = null;
      readyRef.current = false;
      playerRef.current?.destroy();
      playerRef.current = null;
      mount.remove();
    };
  }, [queue, goTo, restoreSound]);

  // Progress bar and timestamps.
  const sync = useCallback(() => {
    const p = readyRef.current ? playerRef.current : null;
    if (!p) return;
    setTime(p.getCurrentTime());
    setDuration(p.getDuration());
  }, []);
  useEffect(() => {
    sync();
    if (!playing) return;
    const id = window.setInterval(sync, 500);
    return () => window.clearInterval(id);
  }, [playing, index, sync]);

  if (!queue) return null;
  const track = queue[index]!;

  // Player not ready yet: remember the request and make sure YouTube is loading.
  const queuePlay = () => {
    wantPlayRef.current = true;
    const start = startRef.current;
    startRef.current = null;
    start?.();
  };

  const toggle = () => {
    gestureRef.current = true;
    const p = ready();
    if (!p) {
      userPausedRef.current = false;
      queuePlay();
      return;
    }
    // Playing but silenced by the browser: the click turns the sound on instead of pausing.
    if (playing && !mutedRef.current && p.isMuted()) {
      restoreSound();
      return;
    }
    if (playing) {
      userPausedRef.current = true;
      p.pauseVideo();
    } else {
      userPausedRef.current = false;
      errorStreakRef.current = 0;
      restoreSound();
      p.playVideo();
    }
  };

  const changeVolume = (v: number) => {
    gestureRef.current = true;
    volumeRef.current = v;
    setVolumeState(v);
    const p = ready();
    p?.setVolume(v);
    if (v > 0 && mutedRef.current) {
      mutedRef.current = false;
      setMuted(false);
      p?.unMute();
    }
  };

  const toggleMute = () => {
    gestureRef.current = true;
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    const p = ready();
    if (next) p?.mute();
    else {
      p?.setVolume(volumeRef.current);
      p?.unMute();
    }
  };

  const silent = muted || volume === 0;
  const VolumeIcon = silent ? VolumeX : volume < 50 ? Volume1 : Volume2;

  const back = () => {
    gestureRef.current = true;
    const p = ready();
    // Restart the current song if it's a few seconds in, otherwise go to the previous one.
    if (p && p.getCurrentTime() > 3) {
      p.seekTo(0, true);
      setTime(0);
    } else {
      goTo(indexRef.current - 1);
    }
  };

  const seek = (sec: number) => {
    gestureRef.current = true;
    setTime(sec);
    ready()?.seekTo(sec, true);
  };

  const btn =
    "grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-primary";

  // Previous / Play / Next. Shown beside the title on phones and tablets, on the second row in the sidebar.
  const controls = (where: string) => (
    <div className={`flex shrink-0 items-center ${where}`}>
      <button type="button" className={btn} onClick={back} aria-label="Previous song">
        <SkipBack className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause" : "Play"}
        className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-cream active:scale-95"
      >
        {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4 translate-x-px" aria-hidden="true" />}
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => {
          gestureRef.current = true;
          errorStreakRef.current = 0;
          goTo(indexRef.current + 1);
          if (!readyRef.current) queuePlay();
        }}
        aria-label="Next song"
      >
        <SkipForward className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <div
      ref={widgetRef}
      role="region"
      aria-label="Music player"
      className="player-shell overflow-hidden max-lg:fixed max-lg:inset-x-3 max-lg:bottom-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:z-40 sm:max-lg:left-auto sm:max-lg:w-80"
    >
      {/* Hidden YouTube player that produces the audio */}
      <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" />

      <div className="flex items-center gap-3 p-2.5 sm:p-3">
        <img src={track.cover} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded object-cover" />
        <div className="min-w-0 flex-1" aria-live="polite">
          <p className="truncate text-sm font-bold text-foreground">{track.title}</p>
          <p className="truncate text-xs text-muted-foreground">
            {track.artist} · {track.album}
          </p>
        </div>
        {controls("lg:hidden")}
      </div>
      {/* Progress: drag (or arrow keys) to jump around the song. */}
      <div className="-mt-1 flex items-center gap-2 px-2.5 pb-2 text-[11px] tabular-nums text-muted-foreground sm:px-3">
        <span className="w-8 shrink-0" aria-hidden="true">
          {clock(time)}
        </span>
        <input
          type="range"
          min={0}
          max={Math.max(duration, 1)}
          step={1}
          value={Math.min(time, duration)}
          disabled={!(duration > 0)}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Song position"
          aria-valuetext={`${clock(time)} of ${clock(duration)}`}
          className="seek-range min-w-0 flex-1"
          style={{ "--fill": `${duration > 0 ? (Math.min(time, duration) / duration) * 100 : 0}%` } as CSSProperties}
        />
        <span className="w-8 shrink-0 text-right" aria-hidden="true">
          {clock(duration > 0 ? duration : -1)}
        </span>
      </div>
      {/* Volume row: hidden on phones, which use their own volume buttons (iOS ignores setVolume). */}
      <div className="flex items-center gap-1 px-2.5 pb-2.5 max-sm:hidden sm:px-3">
        {controls("max-lg:hidden mr-1")}
        <button type="button" className={btn} onClick={toggleMute} aria-label={silent ? "Unmute" : "Mute"} aria-pressed={muted}>
          <VolumeIcon className="h-4 w-4" aria-hidden="true" />
        </button>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={muted ? 0 : volume}
          onChange={(e) => changeVolume(Number(e.target.value))}
          aria-label="Volume"
          className="volume-range min-w-0 flex-1"
        />
        <span className="w-7 text-right text-xs tabular-nums text-muted-foreground lg:hidden" aria-hidden="true">
          {muted ? 0 : volume}
        </span>
      </div>
      {failed && (
        <p className="px-3 pb-2.5 text-xs text-muted-foreground" role="status">
          YouTube won't play here right now.{" "}
          <a className="text-primary underline-offset-2 hover:underline" href={`https://www.youtube.com/watch?v=${track.youtubeId}`} target="_blank" rel="noreferrer">
            Open it on YouTube
          </a>
        </p>
      )}
    </div>
  );
}
