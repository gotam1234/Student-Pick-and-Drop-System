function NotificationCard({ notification }) {
  return (
    <div className="card">
      <div className="top">
        <div className="bus">🚌</div>

        <div className="content">
          <h2>{notification.title}</h2>

          <p>{notification.message}</p>

          <span>{notification.time}</span>
        </div>

        <div className="status">
          {notification.is_read ? "✓ Read" : "🔔 New"}
        </div>
      </div>
    </div>
  );
}

export default NotificationCard;