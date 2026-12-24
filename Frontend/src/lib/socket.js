import { io } from "socket.io-client"

const socket = io(
    import.meta.env.VITE_URL, {
    autoConnect: false,

    transports: ["websocket"],
    auth: (cb) => cb({ token: localStorage.getItem("token") })
}
)

export default socket