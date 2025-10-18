import React, { useEffect, useRef, useState } from "react";
import AgoraRTC, {
  IAgoraRTCClient,
  ICameraVideoTrack,
  IMicrophoneAudioTrack,
} from "agora-rtc-sdk-ng";

const APP_ID = "abfba667e82c4a06af62850cd0572a4c";
const CHANNEL = "testChannel";

export const VideoCalling: React.FC = () => {
  const [joined, setJoined] = useState(false);
  const [localTracks, setLocalTracks] = useState<[IMicrophoneAudioTrack, ICameraVideoTrack] | null>(null);
  const localContainer = useRef<HTMLDivElement | null>(null);
  const client = useRef<IAgoraRTCClient | null>(null);

  useEffect(() => {
    client.current = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

    // When a remote user publishes a track
    client.current.on("user-published", async (user, mediaType) => {
      if (!client.current) return;
      await client.current.subscribe(user, mediaType);

      if (mediaType === "video" && user.videoTrack) {
        const remoteVideo = document.createElement("div");
        remoteVideo.id = user.uid.toString();
        remoteVideo.style.width = "300px";
        remoteVideo.style.height = "200px";
        document.getElementById("remote-container")?.appendChild(remoteVideo);
        user.videoTrack.play(remoteVideo);
      }

      if (mediaType === "audio" && user.audioTrack) {
        user.audioTrack.play();
      }
    });

    // When a remote user leaves or unpublishes
    client.current.on("user-unpublished", (user) => {
      const videoDiv = document.getElementById(user.uid.toString());
      if (videoDiv) videoDiv.remove();
    });

    return () => {
      client.current?.removeAllListeners();
    };
  }, []);

  const joinChannel = async () => {
    if (!client.current) return;

    try {
      await client.current.join(APP_ID, CHANNEL, null, null);
      const tracks = await AgoraRTC.createMicrophoneAndCameraTracks();
      setLocalTracks(tracks);

      // Play local video
      if (localContainer.current) {
        tracks[1].play(localContainer.current);
      }

      // Publish local tracks
      await client.current.publish(tracks);
      setJoined(true);
    } catch (error) {
      console.error("Failed to join channel:", error);
    }
  };

  const leaveChannel = async () => {
    if (!client.current || !localTracks) return;

    try {
      localTracks.forEach((track) => {
        track.stop();
        track.close();
      });

      await client.current.leave();
      setJoined(false);
      setLocalTracks(null);
      
      // Clear local video
      if (localContainer.current) {
        localContainer.current.innerHTML = "";
      }
      
      // Clear remote videos
      const remoteContainer = document.getElementById("remote-container");
      if (remoteContainer) remoteContainer.innerHTML = "";
    } catch (error) {
      console.error("Failed to leave channel:", error);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Agora Video Call (Local Test)</h2>

      <div
        ref={localContainer}
        id="local-container"
        style={{
          width: "300px",
          height: "200px",
          background: "#000",
          margin: "10px auto",
        }}
      ></div>

      <div
        id="remote-container"
        style={{ display: "flex", justifyContent: "center", gap: "10px" }}
      ></div>

      <div style={{ marginTop: "15px" }}>
        {!joined ? (
          <button onClick={joinChannel}>Join Channel</button>
        ) : (
          <button onClick={leaveChannel}>Leave Channel</button>
        )}
      </div>
    </div>
  );
};
