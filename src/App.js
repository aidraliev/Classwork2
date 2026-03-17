import logo from './logo.svg';
import './App.css';
import useFetch from './hooks/useFetch';
import Usercard from './components/card/card';
import { useMemo, useState } from 'react';
import UsersPage from './pages/users';

function App() {
  
  const { data, loading, error } = useFetch("https://dummyjson.com/users")
  const [minAge, setMinAge] = useState('')

  console.log(data)


  const filteredUsers = useMemo(() => {

    if (!data?.users) {
      return [];
    }
    
		if (minAge.trim() === '') {
			return data.users
		}

		const parsedAge = Number(minAge)
		if (Number.isNaN(parsedAge) || parsedAge < 0) {
			return data.users
		}

		return data.users.filter(user => user.age >= parsedAge)
	}, [data.users, minAge])


  if (loading) return <div>loading...</div>

  if (error) return <div>Oops... Something went wrong!</div>

  if (filteredUsers.length === 0) {
    return (
      <div className="App">
        <input value={minAge} onChange={e => setMinAge(e.target.value)} />
        <div>Users not found!</div>
      </div>
    );
  }
  return (
    <div className="App">
      <input value={minAge} onChange={event => setMinAge(event.target.value)}></input>
      <UsersPage users={filteredUsers}></UsersPage>
    </div>
  );
}

export default App;
