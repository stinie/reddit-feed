import heartIcon from "./assets/icon.svg";
import "./App.css";
import { useFeedStore } from "./store/useFeedStore";
import Header from "./components/Header";
import PostForm from "./components/PostForm";
import PostFeed from "./components/PostFeed";

function App() {
  // Previously, App retrieved the current user directly from authService.
  // Now, Zustand holds the current user as shared state.
  // App passes the user to Header as a prop, keeping Header independent of authentication.
  const currentUser = useFeedStore((state) => state.currentUser);
  // The selector subscribes App to the posts in Zustand.
  // App re-renders when the selected posts array changes.
  // Read shared posts here and pass them to the display components.
  const posts = useFeedStore((state) => state.posts);

  return (
    <>
      <div className="app">
        <Header user={currentUser} />
        <main>
          <PostForm />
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
