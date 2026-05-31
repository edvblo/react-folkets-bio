import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      className="like-btn"
      onClick={() => setLiked(!liked)}
      aria-label="Like"
    >
      {liked ? "❤️" : "🤍"}
    </button>
  );
}
