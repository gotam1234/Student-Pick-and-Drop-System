import { useEffect, useState } from "react";
import "./App.css";
import NotificationList from "./components/NotificationList";

function App() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/notifications/")
      .then((res) => res.json())
      .then((data) => setNotifications(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="app">
      <div className="header">
        <div className="icon">🚌</div>

        <div>
          <h1>SafeX Notifications</h1>
          <p>Student Pick & Drop System</p>
        </div>

        <div className="badge">
          {notifications.length} Notifications
        </div>
      </div>

      <NotificationList notifications={notifications} />
    </div>
  );
}

export default App;