
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, Heart, Lock } from "lucide-react";
import "./App.css";

// =====================================
// PERSONAL DETAILS
// =====================================

const GIRL_NAME = "Bubu";
const SECRET_PASSWORD = "0312";

const LOVE_MESSAGES = [
  "You are my favourite person ❤️",
  "Your smile makes my world brighter.",
  "Every moment with you is special.",
  "I am lucky to have you in my life. 💗",
];

const BALLOON_COLORS = ["pink", "purple", "red", "rose"];

// =====================================
// MAIN APP
// =====================================

function App() {
  const [page, setPage] = useState("home");

  const [password, setPassword] = useState("");
  const [count, setCount] = useState(3);
  const [error, setError] = useState("");
  const [noPosition, setNoPosition] = useState({ left: null, top: null });
  const [noRunning, setNoRunning] = useState(false);
  const [questionPage, setQuestionPage] = useState(1);
  const [secondNoOnLeft, setSecondNoOnLeft] = useState(false);
  const [showAngryEmoji, setShowAngryEmoji] = useState(false);

  const [poppedBalloons, setPoppedBalloons] = useState([]);
  const [confetti, setConfetti] = useState(false);

  // =====================================
  // 3-2-1 COUNTDOWN
  // =====================================

  useEffect(() => {
    if (page !== "countdown") return;

    setCount(3);

    const timer = setInterval(() => {
      setCount((previous) => {
        if (previous <= 1) {
          clearInterval(timer);

          setTimeout(() => {
            setPage("welcome");
          }, 900);

          return 1;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [page]);

  // =====================================
  // PASSWORD VALIDATION
  // =====================================

  const checkPassword = () => {
    if (password === SECRET_PASSWORD) {
      setError("");
      setPassword("");
      setQuestionPage(1);
      setNoPosition({ left: null, top: null });
      setNoRunning(false);
      setSecondNoOnLeft(false);
      setShowAngryEmoji(false);
      setPage("love-question");
    } else {
      setError("Oops! That's not the right password ❤️");
      setPassword("");
    }
  };

  // =====================================
  // PLAYFUL NO BUTTON - RUN AWAY
  // =====================================

  const escapeNoButton = () => {
    setNoRunning(true);

    // Let Shinchan run anywhere across the visible screen.
    const characterHalfWidth = 64;
    const characterHalfHeight = 82;
    const minLeft = characterHalfWidth + 8;
    const maxLeft = Math.max(minLeft, window.innerWidth - characterHalfWidth - 8);
    const minTop = characterHalfHeight + 8;
    const maxTop = Math.max(minTop, window.innerHeight - characterHalfHeight - 8);
    const left = minLeft + Math.random() * (maxLeft - minLeft);
    const top = minTop + Math.random() * (maxTop - minTop);

    setNoPosition({ left, top });

    window.setTimeout(() => setNoRunning(false), 700);
  };

  const handleYes = () => {
    if (questionPage === 1) {
      setQuestionPage(2);
      setNoPosition({ left: null, top: null });
      setNoRunning(false);
      return;
    }

    setPage("love-note");
  };

  const handleSecondNo = () => {
    setSecondNoOnLeft((previous) => !previous);
    setShowAngryEmoji(true);
    window.setTimeout(() => setShowAngryEmoji(false), 1100);
  };

  // =====================================
  // BALLOON POPPING
  // =====================================

  const popBalloon = (index) => {
    if (poppedBalloons.includes(index)) return;

    setPoppedBalloons((previous) => [
      ...previous,
      index,
    ]);

    setConfetti(true);

    setTimeout(() => {
      setConfetti(false);
    }, 1000);
  };

  // =====================================
  // RESET EXPERIENCE
  // =====================================

  const restartExperience = () => {
    setPage("home");
    setPassword("");
    setError("");
    setNoPosition({ left: null, top: null });
    setNoRunning(false);
    setQuestionPage(1);
    setSecondNoOnLeft(false);
    setShowAngryEmoji(false);
    setPoppedBalloons([]);
    setConfetti(false);
  };

  // =====================================
  // RENDER
  // =====================================

  return (
    <main className={`birthday-container ${page === "love-question" ? "love-question-active" : ""}`}>

      {/* FLOATING BACKGROUND DECORATION */}

      <div className="floating-decoration">

        {Array.from({ length: 15 }).map((_, i) => (
          <span
            key={i}
            className="floating-heart"
            style={{
              left: `${(i * 19 + 7) % 100}%`,
              animationDelay: `${i * -1.2}s`,
              animationDuration: `${9 + (i % 5)}s`,
            }}
          >
            {i % 2 === 0 ? "💗" : "✨"}
          </span>
        ))}

      </div>

      {/* =================================
          SCREEN 1 - LANDING PAGE
      ================================= */}

      {page === "home" && (

        <section className="birthday-card">

          <div className="top-hearts">
            💗 ✨ 💕 ✨ 💗
          </div>

          <div className="teddy">
            🧸
          </div>

          <p className="welcome">
            A little surprise is waiting for
          </p>

          <h1>
            My {GIRL_NAME} ❤️
          </h1>

          <p className="subtitle">
            Someone very special deserves a magical day!
          </p>

          <div className="clouds">
            ☁️ 💗 ☁️
          </div>

          <button
            onClick={() => setPage("password")}
          >
            Open Your Surprise 💌
          </button>

          <p className="footer-text">
            Made with endless love ❤️
          </p>

        </section>

      )}

      {/* =================================
          SCREEN 2 - PASSWORD
      ================================= */}

      {page === "password" && (

        <section className="countdown-card">

          <button
            className="back-button"
            onClick={() => setPage("home")}
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="lock-icon">
            <Lock size={48} />
          </div>

          <h1 className="countdown-name">
            A Little Secret
          </h1>

          <p className="countdown-message">
            Before we begin, enter your special password 💗
          </p>

          <input
            className="password-input"
            type="password"
            inputMode="numeric"
            maxLength={4}
            placeholder="Enter 4-digit password"
            value={password}
            onChange={(e) => {
              setPassword(
                e.target.value.replace(/\D/g, "")
              );
              setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                checkPassword();
              }
            }}
          />

          {error && (
            <p className="password-error">
              {error}
            </p>
          )}

          <button
            className="peek-button"
            onClick={checkPassword}
            disabled={password.length !== 4}
          >
            Next ❤️
          </button>

          <p className="footer-text">
            Only you know the magic number ✨
          </p>

        </section>

      )}

      {/* =================================
          SCREEN 3 - DO YOU LOVE ME?
      ================================= */}

      {page === "love-question" && (
        <section className="birthday-card love-question-card">
          <div className="top-hearts">💗 ✨ 💕 ✨ 💗</div>

          <div className="question-teddy">
            {questionPage === 1 ? "🥺💗" : "😍✨"}
          </div>

          <p className="welcome">
            {questionPage === 1
              ? "ONE LITTLE QUESTION BEFORE YOUR SURPRISE"
              : "ONE MORE LITTLE QUESTION"}
          </p>

          <h1 className="love-question-title">
            {questionPage === 1 ? "Do You Love Me?" : "Are You Beautiful?"}
          </h1>

          <p className="subtitle">
            {questionPage === 1
              ? "Please say YES! You know I love you so much ❤️"
              : "I already know the answer... but tell me! 💗"}
          </p>

          {questionPage === 1 ? (
            <>
              <div className="love-choice-area">
                <button className="yes-button" onClick={handleYes}>
                  YES 💗
                </button>
              </div>

              {createPortal(
                <button
                  className={`no-runaway ${noRunning ? "is-running" : ""}`}
                  style={noPosition.left === null ? {} : {
                    left: `${noPosition.left}px`,
                    top: `${noPosition.top}px`,
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") escapeNoButton();
                  }}
                  onPointerDown={(event) => {
                    if (event.pointerType === "touch") {
                      event.preventDefault();
                      escapeNoButton();
                    }
                  }}
                  onClick={(event) => {
                    event.preventDefault();
                    escapeNoButton();
                  }}
                  aria-label="NO button that turns into a zany face and runs away"
                >
                  {noRunning ? (
                    <span className="zany-face" role="img" aria-label="zany face">🤪</span>
                  ) : (
                    <span className="no-label">NO 😏</span>
                  )}
                </button>,
                document.body
              )}
              <p className="love-hint">
                Hehe... even NO is too shy to stay! 😂
              </p>
            </>
          ) : (
            <div className="second-question-area">
              <div className="second-question-buttons">
                <button
                  className={`second-answer-button ${secondNoOnLeft ? "answer-right" : "answer-left"}`}
                  onClick={handleYes}
                >
                  YES 💗
                </button>

                <button
                  className={`second-answer-button second-no-button ${secondNoOnLeft ? "answer-left" : "answer-right"}`}
                  onClick={handleSecondNo}
                >
                  NO 😏
                </button>
              </div>

              {showAngryEmoji && (
                <div className="angry-reaction" role="status" aria-label="Angry reaction">
                  😠🔪
                </div>
              )}

              <p className="love-hint">
                Wrong answer! Hehe, try again 😈
              </p>
            </div>
          )}
        </section>
      )}

      {/* =================================
          SCREEN 4 - YES! LOVE SUCCESS
      ================================= */}

      {page === "love-note" && (
        <section
          className="birthday-card love-note-card"
          role="button"
          tabIndex={0}
          aria-label="Birthday love message. Tap anywhere to continue."
          onClick={() => setPage("countdown")}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setPage("countdown");
            }
          }}
        >
          <div className="love-note-sparkles">✦ 💗 ✦ 💕 ✦</div>

          <div className="love-note-seal">💌</div>

          <p className="love-note-eyebrow">A LITTLE TRUTH FROM MY HEART</p>

          <h1 className="love-note-title">
            To My Beautiful Girl
          </h1>

          <div className="love-note-divider">
            <span>♡</span>
          </div>

          <p className="love-note-message">
            You will always be the most beautiful girl in my eyes.
            I don't care what anyone else says or how the world sees you.
            To me, you are beautiful in every little way — your smile,
            your heart, your laugh, and all the little things that make
            you <strong>you</strong>.
          </p>

          <p className="love-note-promise">
            Never doubt how beautiful you are to me.
            Always and forever. ❤️
          </p>

          <div className="love-note-signature">
            With all my love,
            <span>Yours ❤️</span>
          </div>

          <div className="love-note-footer">
            <span className="tap-pulse">♡</span>
            Tap anywhere to continue
            <span className="tap-pulse">♡</span>
          </div>
        </section>
      )}

      {/* =================================
          SCREEN 5 - 3, 2, 1 COUNTDOWN
      ================================= */}

      {page === "countdown" && (

        <section className="countdown-card launch-screen">

          <p className="welcome">
            ARE YOU READY, {GIRL_NAME.toUpperCase()}?
          </p>

          <div
            className="launch-number"
            key={count}
          >
            {count}
          </div>

          <h2 className="countdown-name">
            Get Ready! 💗
          </h2>

          <p className="countdown-message">
            Something beautiful is waiting for you...
          </p>

          <div className="launch-hearts">
            💕 ✨ 💗 ✨ 💕
          </div>

        </section>

      )}

      {/* =================================
          SCREEN 6 - BIRTHDAY WELCOME
      ================================= */}

      {page === "welcome" && (

        <section className="birthday-card next-card">

          <div className="top-hearts">
            💗 ✨ 💕 ✨ 💗
          </div>

          <div className="teddy">
            🧸💕🐰
          </div>

          <p className="welcome">
            TODAY IS ALL ABOUT YOU
          </p>

          <h1>
            Happy Birthday!
          </h1>

          <h2 className="welcome-name">
            My {GIRL_NAME} ❤️
          </h2>

          <p className="subtitle">
            Get ready for a beautiful journey filled
            with love, memories and surprises.
          </p>

          <div className="clouds">
            🎂 🎉 🎀
          </div>

          <button
            onClick={() => setPage("balloons")}
          >
            Let's Begin 💗
          </button>

        </section>

      )}

      {/* =================================
          SCREEN 7 - INTERACTIVE BALLOONS
      ================================= */}

      {page === "balloons" && (

        <section className="birthday-card balloon-screen">

          <div className="top-hearts">
            💗 ✨ 💕 ✨ 💗
          </div>

          <p className="welcome">
            A LITTLE SURPRISE FOR YOU
          </p>

          <h1 className="balloon-heading">
            Pop the Balloons!
          </h1>

          <p className="subtitle">
            Tap each balloon to discover
            a little message from my heart.
          </p>

          {/* BALLOON CONTAINER */}

          <div className="balloon-stage">

            {BALLOON_COLORS.map((color, index) => (

              <button
                key={color}
                className={`balloon-item ${
                  poppedBalloons.includes(index)
                    ? "balloon-popped"
                    : ""
                }`}
                onClick={() => popBalloon(index)}
                disabled={poppedBalloons.includes(index)}
                aria-label={`Pop balloon ${index + 1}`}
              >

               
<div className={`real-balloon ${color}-balloon`}>
  <span className="balloon-shine" />
</div>

<div className="balloon-knot" />
<div className="balloon-string" />

{poppedBalloons.includes(index) && (
  <div className="balloon-blast">
    <span className="blast-ring"></span>
    <span className="blast-core">✨</span>

    {Array.from({ length: 12 }).map((_, particle) => (
      <span
        key={particle}
        className="blast-particle"
        style={{ "--particle": particle }}
      >
        {particle % 3 === 0
          ? "💗"
          : particle % 3 === 1
          ? "✨"
          : "💕"}
      </span>
    ))}
  </div>
)}


              </button>

            ))}

          </div>

          {/* PROGRESS */}

          <p className="balloon-progress">
            {poppedBalloons.length} / 4 balloons popped 💗
          </p>

          {/* ROMANTIC MESSAGES */}

          <div className="revealed-messages">

            {LOVE_MESSAGES.map((message, index) => (

              poppedBalloons.includes(index) && (

                <div
                  className="love-message"
                  key={index}
                >

                  <Heart
                    size={15}
                    fill="currentColor"
                  />

                  {message}

                </div>

              )

            ))}

          </div>

          {/* CONFETTI */}

          {confetti && (

            <div className="pop-confetti">

              {Array.from({ length: 20 }).map((_, i) => (

                <span
                  key={i}
                  style={{ "--i": i }}
                >
                  {i % 2 === 0 ? "💗" : "✨"}
                </span>

              ))}

            </div>

          )}

          {/* NEXT BUTTON */}

          {poppedBalloons.length === 4 ? (

            <button
              className="peek-button"
              onClick={() => setPage("letter")}
            >
              Read My Love Letter 💌
            </button>

          ) : (

            <p className="balloon-instruction">
              Every balloon holds a little piece of my heart.
            </p>

          )}

        </section>

      )}

      {/* =================================
          SCREEN 8 - LOVE LETTER
      ================================= */}

      {page === "letter" && (

        <section className="birthday-card letter-screen">

          <div className="top-hearts">
            💗 ✨ 💕 ✨ 💗
          </div>

          <p className="welcome">
            A MESSAGE FROM MY HEART
          </p>

          <h1 className="letter-heading">
            My Dearest {GIRL_NAME} 💌
          </h1>

          <div className="letter-paper">

            <div className="letter-decoration">
              🌷
            </div>

            <h2>
              Dear {GIRL_NAME},
            </h2>

            <p>
              Happy Birthday, my sweetest girl! ❤️
            </p>

            <p>
              I wish I could put into words how much
              you mean to me. You make my ordinary
              days extraordinary, and your smile
              is one of my favourite things in this world.
            </p>

            <p>
              I hope this new year of your life brings
              you endless happiness, beautiful memories
              and everything your heart wishes for.
            </p>

            <p>
              No matter how many birthdays come and go,
              I hope I get to celebrate many more
              of them with you.
            </p>

            <h2 className="letter-signature">
              Forever yours, ❤️
            </h2>

          </div>

          <button
            className="peek-button"
            onClick={() => setPage("bouquet")}
          >
            A Rose for You 🌹
          </button>

        </section>

      )}

      {/* =================================
          SCREEN 9 - TEMPORARY BOUQUET
      ================================= */}

      {page === "bouquet" && (

        <section className="birthday-card">

          <div className="top-hearts">
            💗 ✨ 💕 ✨ 💗
          </div>

          <h1>
            A Rose for You
          </h1>

          <div className="bouquet">
            💐
          </div>

          <p className="subtitle">
            Just like these roses, you make my world beautiful.
          </p>

          <h2 className="welcome-name">
            Love You, {GIRL_NAME}! ❤️
          </h2>

          <button onClick={restartExperience}>
            Experience Again 💗
          </button>

        </section>

      )}

    </main>
  );
}

export default App;
