import { useState, useEffect } from "react";
import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import hijabiGirl from "@/assets/hijabi-girl.png";

const screens = [
  {
    title: "Happy Birthday, Emaan",
    message: "My Shona, on your special day I want to hold your hand and say — you are my world.",
    nickname: "Shona",
    hint: "Click anywhere to continue",
  },
  {
    title: "To my Meri Alima",
    message: "Every prayer I whisper has your name — may Allah bless you with light, love, and ease.",
    nickname: "Meri Alima",
    dua: "May Allah grant you joy and long life. (اللهم اجعل لها سعادة وراحة)",
    hint: "Tap to read more",
  },
  {
    title: "Little memories",
    message: "I remember your smile the first time — like dawn after a long night. You brighten everything.",
    nickname: "",
    hint: "Keep going, my Shehzadi",
  },
  {
    title: "Why I love you",
    message: "You are patient, kind and you make little homes in every place you go — I love how you pray, how you laugh.",
    nickname: "",
    hint: "Next",
  },
  {
    title: "Promise",
    message: "I promise to protect your heart, to listen, and to grow with you — in faith and in joy.",
    nickname: "",
    hint: "Slide ahead",
  },
  {
    title: "Surprise",
    message: "Tonight, your favourite meal. Tomorrow, a morning walk. Forever, my best company.",
    nickname: "",
    hint: "One more click",
  },
  {
    title: "Short note",
    message: "Shona, your name is my calm. When I say 'Emaan' I feel blessed to have you near.",
    nickname: "Shona",
    hint: "Keep clicking ♥",
  },
  {
    title: "Gift of faith",
    message: "I ask Allah to keep your faith strong, your heart gentle, and our home full of mercy.",
    nickname: "",
    dua: "(اللهم اجعل بيتنا مليئا بالرحمة)",
    hint: "Almost there",
  },
  {
    title: "Two words",
    message: "I love you — not just in words, but in every small promise I keep.",
    nickname: "",
    hint: "One final click",
  },
  {
    title: "Happy Birthday, My Kaka",
    message: "Emaan, my Shehzadi — May this year bring your dreams closer. I will walk beside you, always.",
    nickname: "Shehzadi",
    footer: "With all my love, — Your Kaka",
    hint: "Reload to view again",
    final: true,
  },
];

const BirthdayCard = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleNext = () => {
    if (currentIndex < screens.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowConfetti(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  useEffect(() => {
    const handleKeyboard = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Enter") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, [currentIndex]);

  const currentScreen = screens[currentIndex];

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "var(--gradient-sky)" }}>
      {/* Starry Background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Floating Balloons */}
      <div className="absolute inset-0 pointer-events-none">
        {[1, 2, 3, 4, 5, 6, 7].map((num) => (
          <img
            key={num}
            src={`/b${num}.png`}
            alt={`balloon ${num}`}
            className="absolute w-16 h-20 object-contain animate-float-slow opacity-70"
            style={{
              left: `${(num * 14) % 90}%`,
              top: `${(num * 11) % 80}%`,
              animationDelay: `${num * 0.5}s`,
              animationDuration: `${4 + num * 0.3}s`,
            }}
          />
        ))}
      </div>

      {/* Main Card Container */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div
          className="w-full max-w-4xl bg-card/95 backdrop-blur-xl rounded-3xl overflow-hidden relative"
          style={{
            boxShadow: "var(--shadow-romantic)",
            minHeight: "600px",
          }}
          onClick={(e) => {
            if (!(e.target as HTMLElement).closest("button")) {
              handleNext();
            }
          }}
        >
          {/* Floating Heart */}
          <div className="absolute top-8 right-8 z-20 pointer-events-none">
            <div className="animate-heartbeat">
              <Heart className="w-16 h-16" fill="hsl(var(--romantic-pink))" stroke="none" />
            </div>
          </div>

          {/* Content Screen */}
          <div className="relative p-12 md:p-16 min-h-[600px] flex flex-col items-center justify-center text-center">
            <div className="animate-fade-scale space-y-6 max-w-2xl">
              {/* Hijabi Girl Image on certain screens */}
              {(currentIndex === 0 || currentIndex === screens.length - 1) && (
                <div className="mb-8 flex justify-center">
                  <img
                    src={hijabiGirl}
                    alt="Emaan"
                    className="w-40 h-40 rounded-full object-cover animate-float border-4 border-primary/30"
                    style={{ boxShadow: "var(--shadow-glow)" }}
                  />
                </div>
              )}

              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                {currentScreen.title}
                {currentScreen.nickname && (
                  <span className="text-shimmer"> {currentScreen.nickname}</span>
                )}
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto">
                {currentScreen.message}
              </p>

              {currentScreen.dua && (
                <p className="text-base italic text-primary/80 mt-4 flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  {currentScreen.dua}
                  <Sparkles className="w-4 h-4" />
                </p>
              )}

              {currentScreen.footer && (
                <p className="text-xl font-semibold text-foreground mt-6">
                  {currentScreen.footer}
                </p>
              )}

              <p className="text-sm text-muted-foreground/60 mt-8">{currentScreen.hint}</p>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="absolute bottom-6 left-6 text-sm text-muted-foreground">
            {currentIndex + 1} / {screens.length}
          </div>

          {/* Next Button */}
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            disabled={showConfetti}
            className="absolute bottom-6 right-6 rounded-full px-6 py-3 font-semibold"
            style={{
              background: "var(--gradient-romantic)",
              boxShadow: "var(--shadow-romantic)",
            }}
          >
            {currentIndex === screens.length - 1 ? "Finished" : "Next"}
          </Button>
        </div>
      </div>

      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(100)].map((_, i) => {
            const emojis = ["🎉", "💖", "🌙", "✨", "🎈", "💝", "🌸", "⭐"];
            return (
              <div
                key={i}
                className="absolute text-3xl animate-confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: "-10%",
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${3 + Math.random() * 2}s`,
                }}
              >
                {emojis[Math.floor(Math.random() * emojis.length)]}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BirthdayCard;
