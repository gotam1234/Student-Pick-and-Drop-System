import NotificationCard from "./NotificationCard";

function NotificationList({ notifications }) {
  return (
    <div className="cards">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
        />
      ))}
    </div>
  );
}

export default NotificationList;