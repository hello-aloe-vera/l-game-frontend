import { Link, useNavigate } from "react-router-dom"
import { useEffect } from 'react'
import cookieParser from '../cookieParser'

// messages the socket server sends to a queued player
type QueueMessage =
    | { msg_type: 'queued' }
    | { msg_type: 'match-found'; msg_content: { room: string } };

// matchmaking: waits in the server's queue until another player joins, then goes to the new room
export function Queue() {
    const navigate = useNavigate();
    const user = cookieParser(document.cookie).user;

    useEffect(() => {
        if (user == "") {
            navigate("/log-in");
            return;
        }

        // no room param: the server puts this connection in the queue
        const socket = new WebSocket(`${process.env.REACT_APP_WS_URL}?user=${user}`);

        socket.addEventListener("message", (message) => {
            const parsed_message: QueueMessage = JSON.parse(message.data);
            if (parsed_message.msg_type == "match-found") {
                navigate(`/player-match/${parsed_message.msg_content.room}`);
            }
        });

        // leaving the page takes this player out of the queue
        return () => socket.close();
    }, []);

    return (
        <div className="flex flex-col gap-3">
            <h1>Player Match</h1>
            <p className="text-slate-500">Searching for an opponent...</p>
            <p><Link to="/menu">Cancel</Link></p>
        </div>
    );
}
