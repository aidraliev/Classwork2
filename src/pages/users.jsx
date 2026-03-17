import Usercard from "../components/card/card"
import "./users.css"

function UsersPage({users}){
    return <div className="users__page">{users.map((user) => (
        <Usercard key={user.id} data={user}></Usercard>
      ))}</div>
}

export default UsersPage