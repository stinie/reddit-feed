import heartIcon from "./assets/icon.svg";
import "./App.css";
import { getCurrentUser } from "./services/authService";
import Header from "./components/Header";
import posts from "./data/posts.json";
import PostFeed from "./components/PostFeed";

function App() {
  // App retrieves the current user and passes it to Header as a prop.
  // This keeps Header independent of authentication.
  const currentUser = getCurrentUser();

  return (
    <>
      <div className="app">
        <Header user={currentUser} />
        <main>
          <PostFeed posts={posts} />
        </main>
        <footer className="app-footer">
          Made with
          <img
            src={heartIcon}
            className="footer-heart"
            width="18"
            height="18"
            alt="love"
          />
          for the joy of learning.
        </footer>
      </div>
    </>
  );
}

export default App;
