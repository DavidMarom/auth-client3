import './App.css';
import { fetchBooks } from './services/books.js';
import { login, logout } from './services/auth.js';

function App() {

  const handleBooks = () => {
    fetchBooks().then(books => {
      console.log("Books fetched:", books);
    }).catch(error => {
      console.error("Error fetching books:", error);
    });
  };

  const handleLogin = () => { login("David", "1234") };
  const handleLogout = () => { logout() };

  return (
    <div className="App">
      <header className="App-header">

        <button onClick={handleBooks}>Get Books</button>
        <button onClick={handleLogin}>Login</button>
        <button onClick={handleLogout}>Logout</button>

      </header>
    </div>
  );
}

export default App;
