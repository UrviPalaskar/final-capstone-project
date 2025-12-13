import { useState } from "react";
import Login from "./pages/Login";
import Notes from "./pages/Notes";

function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  return loggedIn ? <Notes /> : <Login />;
}

export default App;
