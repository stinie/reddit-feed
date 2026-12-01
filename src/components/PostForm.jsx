import { useState } from "react";
import { useFeedStore } from "../store/useFeedStore";

function PostForm() {
  // Draft text belongs to this form.
  const [content, setContent] = useState("");

  const currentUser = useFeedStore((state) => state.currentUser);
  const addPost = useFeedStore((state) => state.addPost);

  function handleSubmit(event) {
    event.preventDefault();

    // The store handles post creation and its rules.
    addPost(content);
    setContent("");
  }

  if (!currentUser) {
    return null;
  }

  return (
    <section className="post-form-panel" aria-labelledby="post-form-heading">
      <h2 id="post-form-heading">Share a post</h2>

      <form className="post-form" onSubmit={handleSubmit}>
        <label htmlFor="post-content">
          What would you like to share, {currentUser.firstName}?
        </label>

        <textarea
          id="post-content"
          name="content"
          rows={4}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          required
        />

        <button type="submit" disabled={!content.trim()}>
          Share post
        </button>
      </form>
    </section>
  );
}

export default PostForm;
