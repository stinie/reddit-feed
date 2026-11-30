import UpvoteButton from "./UpvoteButton";

function PostItem({ post }) {
  // Derive the hue from upvotes so equal vote counts share the same color.
  const postHue = (140 + post.upvotes * 47) % 360;
  return (
    // Pass the calculated hue from JavaScript to CSS.
    <article className="post-item" style={{ "--post-hue": postHue }}>
      <p className="post-content">{post.content}</p>
      <UpvoteButton upvotes={post.upvotes} />
    </article>
  );
}

export default PostItem;
