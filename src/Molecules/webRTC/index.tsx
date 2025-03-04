import React, { useState, useEffect, useRef } from "react";
import './webRTC.scss';
import { useParams } from "react-router-dom";

interface WebRTCComponentProps {
    appointmentId: string;
    userId: string;
}

interface WebSocketMessage {
    type?: string;
    sdp?: RTCSessionDescriptionInit;
    candidate?: RTCIceCandidateInit;
    action?: string;
    user?: string;
}

export const WebRTCComponent: React.FC<WebRTCComponentProps> = () => {
    const localVideoRef = useRef<HTMLVideoElement | null>(null);
    const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
    const peerConnection = useRef<RTCPeerConnection | null>(null);
    const socket = useRef<WebSocket | null>(null);
  
    const servers: RTCConfiguration = {
        iceServers: [
            { urls: "stun:stun.l.google.com:19302" },
            {
                urls: "turn:149.56.140.242:5349",
                username: "TruVita",
                credential: "TruVita@123#"
            }
        ]
    };

    const { appointmentId } = useParams<Record<string, string>>();
    const getToken = localStorage.getItem('authToken');
    const userId = localStorage.getItem('userId');
    console.log("User ID:", userId, "Appointment ID:", appointmentId);

    // Debug function to print peer connection state and remote video info
    const debugContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        console.group("Debug Info");
        console.log("PeerConnection:", peerConnection.current);
        if (peerConnection.current) {
            console.log("Local Description:", peerConnection.current.localDescription);
            console.log("Remote Description:", peerConnection.current.remoteDescription);
            console.log("ICE Connection State:", peerConnection.current.iceConnectionState);
            console.log("ICE Gathering State:", peerConnection.current.iceGatheringState);
        }
        console.log("Local Video Element:", localVideoRef.current);
        console.log("Remote Video Element:", remoteVideoRef.current);
        console.groupEnd();
    };

    useEffect(() => {
        // Initialize WebSocket connection
        socket.current = new WebSocket(`wss://futureastra.com/ws/videoconnect/${appointmentId}/?token=${getToken}`);
        socket.current.onopen = () => {
            console.log("Connected to WebRTC signaling server");
        };

        socket.current.onmessage = async (event) => {
            const data: WebSocketMessage = JSON.parse(event.data);
            console.log("Received WebSocket Message:", data);
            if (!peerConnection.current) return;

            try {
                if (data.type === "offer" && data.sdp) {
                    console.log("Processing offer...");
                    await peerConnection.current.setRemoteDescription(new RTCSessionDescription(data.sdp));
                    console.log("Remote description set from offer");
                    const answer = await peerConnection.current.createAnswer();
                    console.log("Answer created:", answer);
                    await peerConnection.current.setLocalDescription(answer);
                    console.log("Local description set for answer");
                    socket.current?.send(JSON.stringify({ type: "answer", sdp: answer }));
                    console.log("Answer sent to signaling server");
                } else if (data.type === "answer" && data.sdp) {
                    if (peerConnection.current.signalingState === "have-local-offer") {
                        console.log("Processing answer...");
                        await peerConnection.current.setRemoteDescription(new RTCSessionDescription(data.sdp));
                        console.log("Remote description set from answer");
                    } else {
                        console.warn("Received answer in signaling state", peerConnection.current.signalingState, "- ignoring duplicate answer.");
                    }
                } else if (data.type === "candidate" && data.candidate) {
                    console.log("Adding received ICE candidate:", data.candidate);
                    await peerConnection.current.addIceCandidate(new RTCIceCandidate(data.candidate));
                } else if (data.action) {
                    handleRemoteActions(data.action);
                }
            } catch (error) {
                console.error("Error handling WebRTC signaling message:", error);
            }
        };

        socket.current.onclose = () => console.log("Disconnected from signaling server");
        startLocalVideo();

        return () => {
            socket.current?.close();
            peerConnection.current?.close();
        };
    }, [appointmentId, getToken]);

    const startLocalVideo = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            console.log("Local stream obtained:", stream);

            const localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
console.log("Remote peer's local tracks:", localStream.getTracks());
            if (localVideoRef.current) {
                localVideoRef.current.srcObject = stream;
            }
            setupPeerConnection(stream);
        } catch (error) {
            console.error("Error accessing media devices:", error);
        }
    };

    const setupPeerConnection = (stream: MediaStream) => {
        peerConnection.current = new RTCPeerConnection(servers);
        console.log("RTCPeerConnection created:", peerConnection.current);

        // Add local tracks
        stream.getTracks().forEach(track => {
            peerConnection.current?.addTrack(track, stream);
        });
        console.log("Local tracks added to peer connection");

        // Set up ontrack handler
        peerConnection.current.ontrack = (event) => {
            const remoteStream = event.streams[0];
            console.log("ontrack event fired, remote stream:", remoteStream);
           
            // Log all tracks to confirm video is present:
            const tracks = remoteStream.getTracks();
            console.log("Remote stream tracks:", tracks);
            tracks.forEach((track, index) => {
                console.log(`Track ${index}: kind=${track.kind}, enabled=${track.enabled}, readyState=${track.readyState}`);
            });
           
            // Attach the stream to the remote video element
            if (remoteVideoRef.current && remoteStream) {
                remoteVideoRef.current.srcObject = remoteStream;
                remoteVideoRef.current.onloadedmetadata = () => {
                    remoteVideoRef.current?.play().catch((error) => {
                        console.error("Error playing remote video:", error);
                    });
                };
            }
          };

        // Handle ICE candidate events
        peerConnection.current.onicecandidate = (event) => {
            if (event.candidate) {
                console.log("Local ICE candidate:", event.candidate);
                socket.current?.send(JSON.stringify({ type: "candidate", candidate: event.candidate }));
            }
        };

        // Monitor ICE connection state
        peerConnection.current.oniceconnectionstatechange = () => {
            console.log("ICE connection state:", peerConnection.current?.iceConnectionState);
        };
    };

    const startCall = async () => {

        if (!peerConnection.current) return;
    
        try {
    
            // No need to call getUserMedia again if already done
    
            const offer = await peerConnection.current.createOffer();
    
            console.log("Offer created:", offer);
            console.log("📜 SDP Offer Content:\n", offer.sdp);
 
    
            await peerConnection.current.setLocalDescription(offer);
    
            console.log("Local description set for offer");
    
            socket.current?.send(JSON.stringify({ type: "offer", sdp: offer }));
    
            console.log("Offer sent to signaling server");
    
        } catch (error) {
    
            console.error("Error starting call:", error);
    
        }
    
    };
    
     

    const toggleAudio = (mute: boolean) => {
        const stream = localVideoRef.current?.srcObject as MediaStream;
        if (!stream) return;
        const audioTrack = stream.getAudioTracks()[0];
        if (mute) {
            audioTrack.enabled = false;
            socket.current?.send(JSON.stringify({ type: "remote_action", action: "mute_audio", user: userId }));
        } else {
            audioTrack.enabled = true;
            socket.current?.send(JSON.stringify({ type: "remote_action", action: "unmute_audio", user: userId }));
        }
    };

    const toggleVideo = (on: boolean) => {
        const stream = localVideoRef.current?.srcObject as MediaStream;
        if (!stream) return;
        const videoTrack = stream.getVideoTracks()[0];
        if (!on) {
            videoTrack.enabled = false;
            socket.current?.send(JSON.stringify({ type: "remote_action", action: "camera_off", user: userId }));
        } else {
            videoTrack.enabled = true;
            socket.current?.send(JSON.stringify({ type: "remote_action", action: "camera_on", user: userId }));
        }
    };

    const handleRemoteActions = (action: string) => {
        if (!remoteVideoRef.current) return;
        switch (action) {
            case "mute_audio":
                remoteVideoRef.current.muted = true;
                break;
            case "unmute_audio":
                remoteVideoRef.current.muted = false;
                break;
            case "camera_off":
                if (remoteVideoRef.current.srcObject) {
                    (remoteVideoRef.current.srcObject as MediaStream)
                        .getVideoTracks().forEach(track => track.enabled = false);
                }
                remoteVideoRef.current.style.display = "none";
                break;
            case "camera_on":
                if (remoteVideoRef.current.srcObject) {
                    (remoteVideoRef.current.srcObject as MediaStream)
                        .getVideoTracks().forEach(track => track.enabled = true);
                }
                remoteVideoRef.current.style.display = "block";
                break;
            default:
                break;
        }
    };

    (async () => {
        const config = {
            iceServers: [
                { urls: "stun:stun.l.google.com:19302" },
                {
                    urls: "turn:149.56.140.242:5349",
                    username: "TruVita",
                    credential: "TruVita@123#"
                }
            ]
        };
     
        const pc = new RTCPeerConnection(config);
        pc.onicecandidate = event => {
            if (event.candidate) {
                console.log("✅ ICE Candidate:", event.candidate.candidate);
            }
        };
     
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        console.log("📜 SDP Offer:\n", offer.sdp);
    })();

    return (
        <div onContextMenu={debugContextMenu}>
            <h2>WebRTC Video Call</h2>
            <video ref={localVideoRef} autoPlay playsInline muted style={{ width: "300px" }} />
            <video ref={remoteVideoRef} autoPlay playsInline style={{ width: "300px" }} />
            
            <div className="btn-wrapper">
                <button onClick={startCall} className="act-btn">Start Call</button>
                <button onClick={() => toggleAudio(true)} className="act-btn">Mute Audio</button>
                <button onClick={() => toggleAudio(false)} className="act-btn">Unmute Audio</button>
                <button onClick={() => toggleVideo(false)} className="act-btn">Turn Off Camera</button>
                <button onClick={() => toggleVideo(true)} className="act-btn">Turn On Camera</button>
            </div>
        </div>
    );
};

export default WebRTCComponent;
