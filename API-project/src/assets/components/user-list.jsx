import { useState } from "react";
import { UserCard } from "./user-card.jsx";

export function UserList() {
  const [users, setUsers] = useState([]);
  const [showUsers, setShowUsers] = useState(false);

  async function handleButtonClick() {

    if (showUsers) {
      setShowUsers(false);
      return;
    }

    if (users.length === 0) {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.log(error);
      }
    }

    setShowUsers(true);
  }

  return (
    <div className="user-list">
      <button onClick={handleButtonClick}>
        {showUsers ? "Hide User List" : "Get User List"}
      </button>

      {showUsers && (
        <div>
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}
