import UpvoteButton from "./UpvoteButton";
import { getUserById } from "../services/userService";

function PostItem({ post }) {
  // Resolve this post's author through the service that owns user lookup.
  const author = getUserById(post.userId);
  // Derive the hue from upvotes so equal vote counts share the same color.
  const postHue = (140 + post.upvotes * 47) % 360;
  return (
    // Pass the calculated hue from JavaScript to CSS.
    <article className="post-item" style={{ "--post-hue": postHue }}>
      {/* Keep author presentation with the individual post. */}
      <header>
        <p className="post-author">
          {author ? `${author.firstName} ${author.lastName}` : "Unknown author"}
        </p>
      </header>
      <p className="post-content">{post.content}</p>
      <UpvoteButton upvotes={post.upvotes} />
    </article>
  );
}

export default PostItem;
