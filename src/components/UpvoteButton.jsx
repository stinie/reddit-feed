function UpvoteButton({ upvotes }) {
  return (
    <button className="upvote-button" type="button" disabled>
      <span aria-hidden="true">↑</span>
      <span>{upvotes} upvotes</span>
    </button>
  );
}

export default UpvoteButton;