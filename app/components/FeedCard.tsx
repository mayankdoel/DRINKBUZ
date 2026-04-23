"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Heart, MessageCircle, Share2, Award, Flame, Trophy, Users } from "lucide-react";
import type { FeedItem } from "../lib/types";
import styles from "./FeedCard.module.css";

const categoryEmoji: Record<string, string> = {
  beer: "🍺",
  wine: "🍷",
  cocktail: "🍸",
  spirits: "🥃",
  shot: "🥂",
  "non-alcoholic": "🧃",
  custom: "✨",
};

export default function FeedCard({ item }: { item: FeedItem }) {
  const { status } = useSession();
  const [liked, setLiked] = useState(item.liked);
  const [likeCount, setLikeCount] = useState(item.likes);
  const [comments, setComments] = useState(item.commentList || []);
  const [commentCount, setCommentCount] = useState(item.comments);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const isLivePost = !item.id.startsWith("feed_");

  const handleLike = async () => {
    const newLiked = !liked;
    setLiked(newLiked);
    setLikeCount((c) => (newLiked ? c + 1 : c - 1));
    
    if (item.id && !item.id.startsWith("feed_")) {
      try {
        const response = await fetch("/api/drinks/like", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: item.id, like: newLiked }),
        });

        if (!response.ok) {
          throw new Error("Like request failed");
        }
      } catch (e) {
        console.error(e);
        setLiked(!newLiked);
        setLikeCount((c) => (newLiked ? c - 1 : c + 1));
      }
    }
  };

  const handleComment = async () => {
    if (!isLivePost) {
      setShowCommentBox((open) => !open);
      return;
    }

    if (!showCommentBox) {
      setShowCommentBox(true);
      return;
    }

    const normalizedComment = commentText.trim();

    if (!normalizedComment || isSubmittingComment) {
      return;
    }

    if (status !== "authenticated") {
      alert("Please sign in to comment.");
      return;
    }

    setIsSubmittingComment(true);

    try {
      const response = await fetch("/api/drinks/comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, text: normalizedComment }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.message || "Comment request failed");
      }

      if (data?.comment) {
        setComments((current) => [...current, data.comment]);
      }

      setCommentCount(typeof data?.commentsCount === "number" ? data.commentsCount : commentCount + 1);
      setCommentText("");
      setShowCommentBox(false);
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : "Failed to post comment");
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Drinkbuzz update from ${item.name}`,
          text: `Check out what ${item.name} is up to on Drinkbuzz!`,
          url: window.location.href,
        });
      } catch (err) {
        console.error("Share failed", err);
      }
    } else {
      alert("Sharing is not supported on this device.");
    }
  };

  const renderContent = () => {
    switch (item.type) {
      case "drink_log":
        return (
          <>
            {item.venue ? (
              <p className={styles.action}>
                checked in at <strong>{item.venue}</strong>
                {item.squad && <span> with <Users size={12} style={{display:'inline'}}/> <strong>{item.squad}</strong></span>}
              </p>
            ) : (
              <p className={styles.action}>
                logged a new drink
                {item.squad && <span> with <Users size={12} style={{display:'inline'}}/> <strong>{item.squad}</strong></span>}
              </p>
            )}
            {item.imageUrl && (
              <div style={{ margin: "12px 0", borderRadius: "12px", overflow: "hidden" }}>
                <img src={item.imageUrl} alt="drink" style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
            )}
            <div className={styles.drinkRow}>
              <span className={styles.drinkEmoji}>
                {categoryEmoji[item.drinkCategory || "custom"]}
              </span>
              <h4 className={styles.drinkName}>{item.drink}</h4>
            </div>
            {item.rating && (
              <div className={styles.rating}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={i < item.rating! ? styles.starFilled : styles.star}
                  >
                    ★
                  </span>
                ))}
              </div>
            )}
            {item.review && (
              <p className={styles.reviewText}>
                "{item.review}"
              </p>
            )}
          </>
        );
      case "badge_unlock":
        return (
          <div className={styles.badgeUnlock}>
            <Award size={20} className={styles.badgeIcon} />
            <div>
              <p className={styles.action}>unlocked a new badge!</p>
              <h4 className={styles.badgeName}>{item.badge}</h4>
            </div>
          </div>
        );
      case "session_complete":
        return (
          <>
            <p className={styles.action}>
              completed a session at <strong>{item.venue}</strong>
            </p>
            <div className={styles.sessionTag}>
              <Trophy size={16} />
              Session Complete
            </div>
          </>
        );
      case "streak":
        return (
          <div className={styles.streakBanner}>
            <Flame size={24} className={styles.flameIcon} />
            <div>
              <p className={styles.action}>is on fire!</p>
              <h4 className={styles.streakText}>Streak continues 🔥</h4>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar}>
          {item.name[0]}
        </div>
        <div className={styles.userInfo}>
          <div className={styles.nameRow}>
            <strong>{item.name}</strong>
            <span className={styles.time}>{item.timestamp}</span>
          </div>
          <span className={styles.username}>@{item.username}</span>
        </div>
      </div>

      <div className={styles.body}>{renderContent()}</div>

      {(comments.length > 0 || showCommentBox) && (
        <div className={styles.commentsSection}>
          {comments.length > 0 && (
            <div className={styles.commentsList}>
              {comments.map((comment) => (
                <div key={comment.id} className={styles.commentItem}>
                  <span className={styles.commentAuthor}>@{comment.username}</span>
                  <span className={styles.commentText}>{comment.text}</span>
                </div>
              ))}
            </div>
          )}

          {showCommentBox && (
            <div className={styles.commentComposer}>
              <input
                type="text"
                value={commentText}
                onChange={(event) => setCommentText(event.target.value)}
                placeholder={isLivePost ? "Write a comment..." : "Comments are only available on live posts"}
                className={styles.commentInput}
                disabled={!isLivePost || isSubmittingComment}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    void handleComment();
                  }
                }}
              />
              {isLivePost && (
                <button
                  type="button"
                  className={styles.commentSubmit}
                  disabled={!commentText.trim() || isSubmittingComment}
                  onClick={() => void handleComment()}
                >
                  {isSubmittingComment ? "Posting..." : "Post"}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      <div className={styles.tags}>
        {item.xp && (
          <span className={`${styles.tag} ${styles.tagXp}`}>+{item.xp} XP</span>
        )}
        {item.mood && (
          <span className={`${styles.tag} ${styles.tagMood}`}>{item.mood}</span>
        )}
      </div>

      <div className={styles.actions}>
        <button
          className={`${styles.actionBtn} ${liked ? styles.liked : ""}`}
          onClick={handleLike}
        >
          <Heart size={18} fill={liked ? "currentColor" : "none"} />
          <span>{likeCount}</span>
        </button>
        <button className={styles.actionBtn} onClick={() => void handleComment()}>
          <MessageCircle size={18} />
          <span>{commentCount}</span>
        </button>
        <button className={styles.actionBtn} onClick={handleShare}>
          <Share2 size={18} />
        </button>
      </div>
    </article>
  );
}
