import { useDispatch, useSelector } from "react-redux"
import type { user } from "../utils/types"
import { useState } from "react"
import { addUser } from "../store/slices/userSlice";

export default function UserManager() {
    const [newUser, setNewUser] = useState({
        id: Math.floor(Math.random() * 9999),
        name: ""
    });

    const dispatch = useDispatch();

    const users = useSelector((state: any) => state.user.users);

    const handleClick = () => {
        dispatch(addUser(newUser));
    };

    return (
        <div>
            <h1>danh sach nguoi dung</h1>
            <input
                type="text"
                value={newUser.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNewUser({ ...newUser, name: e.target.value })
                }
            />
            <button onClick={handleClick}>them user</button>
            <ol>
                {users.map((item: user,index:number) => (
                    <li key={item.id}>{item.name} <button>xoa</button></li>
                ))}
            </ol>
        </div>
    );
}
