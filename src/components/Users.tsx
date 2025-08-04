import { use, useState } from "react";

interface User {
    id: number;
    name: string;
    email: string;
}

const Users = ({ usersPromise }: { usersPromise: Promise<User[]> }) => {

    const initialUsers = use(usersPromise);

    const [users, setUsers] = useState(initialUsers)

    console.log(users);

    const Header = new Headers();
    Header.append("Content-Type", "application/json");

    const handleAddUser = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const form = event.target as HTMLFormElement;
        const name = (form.elements.namedItem("name") as HTMLInputElement).value;
        const email = (form.elements.namedItem("email") as HTMLInputElement).value;

        const user = { name, email };

        console.log(user);

        fetch("http://localhost:3000/users", {
            method: "POST",
            headers: Header,
            body: JSON.stringify(user),
        })
        .then(res => res.json())
        .then(data => {
            console.log("Data after adding", data);

            const newUsers = [...users, data];
            setUsers(newUsers);

            form.reset();
        });
    }

    return (
      <>
        <form onSubmit={handleAddUser}>
          <input type="text" name="name" placeholder="Name" />
          <br />
          <input type="email" name="email" placeholder="Email" />
          <br />
          <input type="submit" value="Add User" />
        </form>

        <div>
          {users.map((user: User, index) => (
            <div key={index}>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
          ))}
        </div>
      </>
    );
};

export default Users;