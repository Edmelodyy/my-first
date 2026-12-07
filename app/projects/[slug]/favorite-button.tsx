"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [favorited, setFavorited] = useState(false);

  return (
    <button onClick={() => setFavorited(!favorited)}>
      {favorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}