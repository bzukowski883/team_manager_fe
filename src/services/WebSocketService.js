class WebSocketService {
    constructor() {
        this.socket = null;
    }

    connect() {
        this.socket = new WebSocket("ws://localhost:3000");

        this.socket.addEventListener("open", () => {
            console.log("Connected");
        });

        this.socket.addEventListener("message", (event) => {
            const message = JSON.parse(event.data);

            switch (message.type) {
                case "calendarEventCreated":
                    break;
            }
            
            console.log("Received:", message);
        });

        this.socket.addEventListener("close", () => {
            console.log("Disconnected");
        });

        this.socket.addEventListener("error", (err) => {
            console.error(err);
        });
    }

    send(data) {
        if (this.socket?.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify(data));
        }
    }

    disconnect() {
        this.socket?.close();
    }
}

export default new WebSocketService();