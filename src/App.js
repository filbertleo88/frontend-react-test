import React from "react";
import Login from "./components/Login";

function App() {
  const [useServerState, setUseServerState] = React.useState({
    status: "",
    message: "",
    user: "",
  });
  return (
    <div className="App">
      <h1>Welcome to My App</h1>
      testing
      <button
        onClick={async () => {
          try {
            const response = await fetch("http://localhost:3001/login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                username: "admin",
                password: "1234",
              }),
            });
            const data = await response.json();
            setUseServerState(data);
          } catch (error) {
            setUseServerState({
              status: "error",
              message: error.message,
              user: "",
            });
          }
        }}
      >
        Fetch Server Status
      </button>
      <p>Status: {useServerState.status}</p>
      <p>Message: {useServerState.message}</p>
      <p>User: {useServerState.user}</p>
      <Login />
    </div>
  );
}

export default App;
