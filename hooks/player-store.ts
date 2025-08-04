import AsyncStorage from "@react-native-async-storage/async-storage";
import { Audio, AVPlaybackStatus } from "expo-av";
import { useEffect, useState } from "react";
import { Platform } from "react-native";

import createContextHook from "@nkzw/create-context-hook";
import { PlayerState, Track } from "@/types/music";

// Initialize Audio
if (Platform.OS !== "web") {
  Audio.setAudioModeAsync({
    playsInSilentModeIOS: true,
    staysActiveInBackground: true,
    shouldDuckAndroid: true,
  });
}

export const [PlayerProvider, usePlayer] = createContextHook(() => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [playerState, setPlayerState] = useState<PlayerState>("idle");
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [queue, setQueue] = useState<Track[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);

  // Load saved state
  useEffect(() => {
    const loadSavedState = async () => {
      try {
        const savedTrackJson = await AsyncStorage.getItem("currentTrack");
        const savedQueueJson = await AsyncStorage.getItem("queue");
        const savedQueueIndex = await AsyncStorage.getItem("queueIndex");

        if (savedTrackJson) {
          const savedTrack = JSON.parse(savedTrackJson);
          setCurrentTrack(savedTrack);
        }

        if (savedQueueJson) {
          const savedQueue = JSON.parse(savedQueueJson);
          setQueue(savedQueue);
        }

        if (savedQueueIndex) {
          setQueueIndex(parseInt(savedQueueIndex, 10));
        }
      } catch (error) {
        console.log("Error loading saved player state:", error);
      }
    };

    loadSavedState();
  }, []);

  // Save state when it changes
  useEffect(() => {
    const saveState = async () => {
      if (currentTrack) {
        await AsyncStorage.setItem(
          "currentTrack",
          JSON.stringify(currentTrack)
        );
      }
      if (queue.length > 0) {
        await AsyncStorage.setItem("queue", JSON.stringify(queue));
        await AsyncStorage.setItem("queueIndex", queueIndex.toString());
      }
    };

    saveState();
  }, [currentTrack, queue, queueIndex]);

  // Playback status update handler
  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      setPosition(status.positionMillis / 1000);
      setDuration(status.durationMillis ? status.durationMillis / 1000 : 0);

      if (status.didJustFinish) {
        playNext();
      }

      if (status.isPlaying) {
        setPlayerState("playing");
      } else if (status.isBuffering) {
        setPlayerState("loading");
      } else {
        setPlayerState("paused");
      }
    }
  };

  // Load and play a track
  const loadTrack = async (track: Track) => {
    try {
      console.log("Loading track:", track.title);

      // Unload previous sound
      if (sound) {
        await sound.unloadAsync();
        setSound(null);
      }

      setPlayerState("loading");
      setCurrentTrack(track);
      setPosition(0);

      if (Platform.OS === "web") {
        // Web fallback - simulate playback
        setDuration(track.duration);
        setIsLoaded(true);
        setPlayerState("playing");
        console.log("Web platform - simulating audio playback");
        return;
      }

      // Load actual audio on mobile
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: track.audioUrl },
        { shouldPlay: true },
        onPlaybackStatusUpdate
      );

      setSound(newSound);
      setIsLoaded(true);
      console.log("Audio loaded successfully");
    } catch (error) {
      console.log("Error loading sound:", error);
      setPlayerState("idle");
      // Fallback to simulation on error
      setDuration(track.duration);
      setIsLoaded(true);
      setPlayerState("playing");
    }
  };

  // Play a track and set up queue
  const playTrack = (track: Track, tracksQueue: Track[] = []) => {
    if (tracksQueue.length > 0) {
      const trackIndex = tracksQueue.findIndex((t) => t.id === track.id);
      setQueue(tracksQueue);
      setQueueIndex(trackIndex !== -1 ? trackIndex : 0);
    } else if (currentTrack?.id !== track.id) {
      setQueue([track]);
      setQueueIndex(0);
    }

    loadTrack(track);
  };

  // Toggle play/pause
  const togglePlay = async () => {
    if (!currentTrack) return;

    try {
      if (Platform.OS === "web") {
        // Web simulation
        setPlayerState(playerState === "playing" ? "paused" : "playing");
        return;
      }

      if (!sound || !isLoaded) {
        // If no sound loaded, load current track
        if (currentTrack) {
          await loadTrack(currentTrack);
        }
        return;
      }

      if (playerState === "playing") {
        await sound.pauseAsync();
      } else {
        await sound.playAsync();
      }
    } catch (error) {
      console.log("Error toggling play:", error);
      // Fallback to state change
      setPlayerState(playerState === "playing" ? "paused" : "playing");
    }
  };

  // Skip to next track
  const playNext = () => {
    if (queue.length === 0) return;

    const nextIndex = (queueIndex + 1) % queue.length;
    setQueueIndex(nextIndex);
    loadTrack(queue[nextIndex]);
  };

  // Skip to previous track
  const playPrevious = () => {
    if (queue.length === 0) return;

    // If position > 3 seconds, restart current track
    if (position > 3) {
      setPosition(0);
      if (Platform.OS !== "web" && sound) {
        sound.setPositionAsync(0);
      }
      return;
    }

    const prevIndex = (queueIndex - 1 + queue.length) % queue.length;
    setQueueIndex(prevIndex);
    loadTrack(queue[prevIndex]);
  };

  // Seek to position
  const seekTo = async (seconds: number) => {
    try {
      if (Platform.OS === "web") {
        // Web simulation
        setPosition(seconds);
        return;
      }

      if (!sound || !isLoaded) return;

      await sound.setPositionAsync(seconds * 1000);
    } catch (error) {
      console.log("Error seeking:", error);
      setPosition(seconds);
    }
  };

  // Update position for web simulation
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (Platform.OS === "web" && playerState === "playing" && currentTrack) {
      interval = setInterval(() => {
        setPosition((prev) => {
          const newPos = prev + 1;
          if (newPos >= duration) {
            // Auto play next track
            playNext();
            return 0;
          }
          return newPos;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [playerState, currentTrack, duration]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync().catch(console.log);
      }
    };
  }, [sound]);

  return {
    currentTrack,
    playerState,
    position,
    duration,
    queue,
    queueIndex,
    playTrack,
    togglePlay,
    playNext,
    playPrevious,
    seekTo,
  };
});
