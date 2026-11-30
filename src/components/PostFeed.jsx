import PostItem from "./PostItem";

function PostFeed({ posts }) {
  // Sort a copy of the posts to preserve the original array.
  // Highest upvotes first; newest first when upvotes are equal.
  const sortedPosts = [...posts].sort((firstPost, secondPost) => {
    const upvoteDifference = secondPost.upvotes - firstPost.upvotes;

    if (upvoteDifference !== 0) {
      return upvoteDifference;
    }

    return new Date(secondPost.createdAt) - new Date(firstPost.createdAt);
  });

  return (
    <section className="post-feed" aria-labelledby="feed-heading">
      <h2 id="feed-heading">Latest posts</h2>

      <ul className="post-list">
        {sortedPosts.map((post) => (
          <li key={post.id}>
            <PostItem post={post} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default PostFeed;
