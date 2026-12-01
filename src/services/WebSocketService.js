class WebSocketService {
    constructor() {
        this.socket = null;
        this.listeners = {}
    }

    connect() {
        //defines the server location (origin of the page aka the reverse proxy)
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";

        this.socket = new WebSocket(
        `${protocol}//${window.location.host}/ws/`
        );

        //attempts to open the socket
        this.socket.addEventListener("open", () => {
            console.log("Connected");
        });

        //this is called when a message is recieved from the server, and the switch determines what to do with it based on type
        this.socket.addEventListener("message", (event) => {
            console.log(event)
            const message = JSON.parse(event.data);
            
            console.log("Received:", message);

            this.emit(message.type, message.data)
            
        });

        //what happens on close
        this.socket.addEventListener("close", (event) => {
            console.log(
                "Disconnected",
                "code:", event.code,
                "reason:", event.reason,
                "clean:", event.wasClean);
            });

        this.socket.addEventListener("error", (err) => {
            console.error(err);
        });
    }

    //this sends the data to the server
    send(type, data) {
        if (this.socket?.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify({type, data}));
        }
    }

    disconnect() {
        if (this.socket?.readyState === WebSocket.OPEN) {
            this.socket.close();
        }
    }

    //register a new event listener
    on(key, callback){
        if(!this.listeners[key])
            this.listeners[key] = []

        this.listeners[key].push(callback)
    }

    //trigger an existing event listener
    emit(key, message){
        console.log(message)
        const callbacks = this.listeners[key] || []

        for (let callback of callbacks)
            callback(message)
    }
}

export default new WebSocketService();