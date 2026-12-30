import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faCircleCheck, faEllipsis, faHeart, faCopy, faFlag } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";

export default function ReviewCard({ review }) {
  const { name, verified, rating, comment, date } = review;
  const [menuOpen, setMenuOpen] = useState(false);
  const [liked, setLiked] = useState(false);
  const [notice, setNotice] = useState("");
  const menuRef = useRef(null);

  useEffect(() => {
    const close = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 1800);
  };

  const copyReview = async () => {
    try {
      await navigator.clipboard.writeText(comment);
      showNotice("Copied!");
    } catch {
      showNotice("Copy unavailable");
    }
    setMenuOpen(false);
  };

  return (
    <div className="review-card" ref={menuRef}>
      <div className="review-card__header">
        <div className="review-card__stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <FontAwesomeIcon
              key={i}
              icon={faStar}
              className={`review-card__star ${
                i < rating ? "review-card__star--filled" : ""
              }`}
            />
          ))}
        </div>
        <button className="review-card__menu-btn" aria-label="Review options" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <FontAwesomeIcon icon={faEllipsis} />
        </button>
        {menuOpen && (
          <div className="review-card__menu" role="menu">
            <button onClick={() => { setLiked((value) => !value); setMenuOpen(false); }}>
              <FontAwesomeIcon icon={faHeart} /> {liked ? "Unlike" : "Helpful"} {liked && "♥"}
            </button>
            <button onClick={copyReview}><FontAwesomeIcon icon={faCopy} /> Copy Review Text</button>
            <button onClick={() => { showNotice("Reported"); setMenuOpen(false); }}><FontAwesomeIcon icon={faFlag} /> Report Review</button>
          </div>
        )}
      </div>

      <div className="review-card__name-row">
        <h3 className="review-card__name">{name}</h3>
        {verified && (
          <FontAwesomeIcon icon={faCircleCheck} className="review-card__verified" />
        )}
      </div>

      <p className="review-card__comment">"{comment}"</p>

      <p className="review-card__date">Posted on {date}</p>
      {liked && <span className="review-card__helpful">♥ Helpful</span>}
      {notice && <span className="review-card__notice" role="status">{notice}</span>}
    </div>
  );
}