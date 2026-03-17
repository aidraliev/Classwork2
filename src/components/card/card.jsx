import "./card.css"

function Usercard({data}){
    return <div className="user__card">
        <p>FirstName: {data.firstName}</p>
        <p>LastName: {data.lastName}</p>
        <p>Age: {data.age}</p>
        <p>Email: {data.email}</p>
    </div>
}
export default Usercard