import { setPath } from "button-sounds";
import { useImperativeButtonSounds } from "button-sounds/react";
import { useFeedStore } from "../store/useFeedStore";

// Load audio from the application's public folder.
setPath(`${import.meta.env.BASE_URL}sounds/`);

function UpvoteButton({ post }) {
  const currentUser = useFeedStore((state) => state.currentUser);
  const upvotePost = useFeedStore((state) => state.upvotePost);
  const { press } = useImperativeButtonSounds("asus-mouse", {
    volume: 0.3,
  });

  const isOwnPost = post.userId === currentUser?.id;
  const isDisabled = !currentUser || isOwnPost;

  function handleClick() {
    const didUpvote = upvotePost(post.id);

    // Play feedback only after an accepted vote.
    if (didUpvote) {
      press();
    }
  }

  return (
    <button
      className="upvote-button"
      type="button"
      onClick={handleClick}
      disabled={isDisabled}
      title={isOwnPost ? "You cannot upvote your own post." : undefined}
    >
      <span aria-hidden="true">↑</span>
      <span>{post.upvotes} upvotes</span>
      {isOwnPost && <span>(your post)</span>}
    </button>
  );
}

export default UpvoteButton;
