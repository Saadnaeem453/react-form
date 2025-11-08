import { useState, useEffect, useRef, useCallback } from "react";
import { Heart, Sparkles, Star, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import hijabiGirl from "@/assets/hijabi-girl.png";

interface Particle {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

const screens = [
  {
    title: "Happy Birthday, Emaan",
    message: "My Shona — today I celebrate you. Your smile makes my days softer and brighter.",
    nickname: "Shona",
    hint: "Click anywhere to continue",
  },
  {
    title: "To Future ",
    message: "Every prayer I whisper has your name. I pray Allah fills your life with light and ease.",
    nickname: "Alima",
    dua: "اللَّهُمَّ احْفَظْهَا مِنْ كُلِّ شَرٍّ وَسُوءٍ\n(Allahumma ihfazha min kulli sharrin wa su’)\n\"O Allah, protect her from every evil and harm.\"",

    hint: "Tap to read more",
  },
  {
    title: "Little memories",
    message: "I keep small moments of you in my heart — your quiet laugh, your thoughtful silence. They mean so much.",
    nickname: "",
    hint: "Keep going, my Shehzadi",
  },
  {
    title: "Why I admire you",
    message: "You are gentle, steady in faith, and kind in ways big and small. I admire the person you are.",
    nickname: "",
    hint: "Next",
  },
  {
    title: "A humble wish",
    message: "I don’t want to push my will on you — only to support you. I sincerely hope to be someone who uplifts you.",
    nickname: "",
    hint: "Slide ahead",
  },
  {
    title: "Wishes for your days",
    message: "May each morning bring you peace, each evening bring you rest, and every step bring you nearer to happiness.",
    nickname: "",
    hint: "One more click",
  },
  {
    title: "Short, honest line ",
    message: "Kaky, when I say your name my heart feels calm. I am grateful for you, always.",
    nickname: "Kaky",
    hint: "Keep clicking ♥",
  },
  {
    title: "Gift of faith",
    message: "I ask Allah to strengthen your iman, to make your heart firm, and to surround you with mercy.",
    nickname: "",
    dua: "ربنا زدها إيمانا وطمأنينة\n(Rabbana zidha imanan wa tum'anīnah)\n\"O Allah, increase her in faith and tranquility.\"",
    hint: "Almost there",
  },
  {
    title: "Best future",
    message: "May Allah open doors of goodness for you — in health, in work, in love, and in faith.",
    nickname: "",
    dua: "اللهم ارزقها خير الدنيا والآخرة\n(Allahumma arzuqha khayr al-dunya wal-akhirah)\n\"O Allah, grant her the best of this world and the next.\"",
    hint: "One final click",
  },
  {
    title: "Happy Birthday ",
    message: "I wish you a beautiful year ahead. May Allah grant you every good wish and make your path easy.",
    nickname: "Emaan",
    footer: "With warm duas and love — Your Kaka",
    hint: "Reload to view again",
    final: true,
  },
];


const BirthdayCard = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [clickRipples, setClickRipples] = useState<ClickRipple[]>([]);
  const [balloonPops, setBalloonPops] = useState<number[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHeartOpened, setIsHeartOpened] = useState(false);
  const [isRibbonVisible, setIsRibbonVisible] = useState(true);
  const [showBalloons, setShowBalloons] = useState(false);
  const particleIdRef = useRef(0);
  const rippleIdRef = useRef(0);

  const createParticles = (x: number, y: number) => {
    const emojis = ["💖", "✨", "🌸", "💝", "⭐", "🌙"];
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < 8; i++) {
      newParticles.push({
        id: particleIdRef.current++,
        x,
        y,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
      });
    }
    
    setParticles((prev) => [...prev, ...newParticles]);
    
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 1000);
  };

  const createRipple = (x: number, y: number) => {
    const ripple = { id: rippleIdRef.current++, x, y };
    setClickRipples((prev) => [...prev, ripple]);
    
    setTimeout(() => {
      setClickRipples((prev) => prev.filter((r) => r.id !== ripple.id));
    }, 800);
  };

  const handleNext = useCallback(() => {
    if (isTransitioning) return;
    
    if (currentIndex < screens.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
        setIsTransitioning(false);
      }, 300);
    } else {
      setShowConfetti(true);
      setShowBalloons(true);
    }
  }, [currentIndex, isTransitioning]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => prev - 1);
        setIsTransitioning(false);
      }, 300);
    }
  }, [currentIndex]);

  const handleRibbonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    createParticles(e.clientX, e.clientY);
    // Fade out ribbon
    setIsRibbonVisible(false);
    // After ribbon fades, open heart
    setTimeout(() => {
      setIsHeartOpened(true);
    }, 600);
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
  }, [handleNext, handlePrev]);

  // Reset heart and ribbon when going back to first screen
  useEffect(() => {
    if (currentIndex === 0) {
      setIsHeartOpened(false);
      setIsRibbonVisible(true);
    }
  }, [currentIndex]);

  const handleBalloonClick = (balloonNum: number, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (balloonPops.includes(balloonNum)) return;
    
    setBalloonPops((prev) => [...prev, balloonNum]);
    createParticles(e.clientX, e.clientY);
    
    // Reset after animation
    setTimeout(() => {
      setBalloonPops((prev) => prev.filter((b) => b !== balloonNum));
    }, 1500);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("button") || (e.target as HTMLElement).closest(".balloon") || (e.target as HTMLElement).closest(".heart-container") || (e.target as HTMLElement).closest(".ribbon")) {
      return;
    }
    
    // Don't allow clicking through on first screen if heart isn't opened
    if (currentIndex === 0 && !isHeartOpened) {
      return;
    }
    
    createRipple(e.clientX, e.clientY);
    createParticles(e.clientX, e.clientY);
    handleNext();
  };

  const currentScreen = screens[currentIndex];

  return (
    <div className="min-h-screen relative overflow-hidden cursor-pointer" style={{ background: "var(--gradient-sky)" }}>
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

      {/* Interactive Floating Balloons */}
      <div className="absolute inset-0">
        {[1, 2, 3, 4, 5, 6, 7].map((num) => (
          <div
            key={num}
            className={`balloon absolute w-20 h-24 cursor-pointer transition-all duration-300 hover:scale-125 ${
              balloonPops.includes(num) ? "animate-ping opacity-0" : "animate-float-slow opacity-80 hover:opacity-100"
            }`}
            style={{
              left: `${(num * 14) % 90}%`,
              top: `${(num * 11) % 80}%`,
              animationDelay: `${num * 0.5}s`,
              animationDuration: `${4 + num * 0.3}s`,
            }}
            onClick={(e) => handleBalloonClick(num, e)}
          >
            <img
              src={`/b${num}.png`}
              alt={`balloon ${num}`}
              className="w-full h-full object-contain drop-shadow-lg"
              onError={(e) => {
                // Fallback if balloon images don't exist
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        ))}
      </div>

      {/* Click Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="fixed text-3xl pointer-events-none z-50"
          style={{
            left: particle.x,
            top: particle.y,
            animation: "particleBurst 1s ease-out forwards",
          }}
        >
          {particle.emoji}
        </div>
      ))}

      {/* Click Ripples */}
      {clickRipples.map((ripple) => (
        <div
          key={ripple.id}
          className="fixed pointer-events-none z-40"
          style={{
            left: ripple.x - 50,
            top: ripple.y - 50,
          }}
        >
          <div className="w-24 h-24 rounded-full border-4 border-primary/40 animate-ping" />
        </div>
      ))}

      {/* Background Blur Overlay - when heart is not opened (behind card) */}
      {currentIndex === 0 && !isHeartOpened && (
        <div 
          className="fixed inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            backgroundColor: "rgba(0, 0, 0, 0.2)",
            zIndex: 5,
          }}
        />
      )}

      {/* Main Card Container */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div
          className="w-full max-w-4xl bg-card/95 backdrop-blur-xl rounded-3xl overflow-hidden relative"
          style={{
            boxShadow: "var(--shadow-romantic)",
            minHeight: "600px",
          }}
          onClick={handleCardClick}
        >
          {/* Interactive Floating Heart */}
          <div 
            className="absolute top-8 right-8 z-20 cursor-pointer group"
            onClick={(e) => {
              e.stopPropagation();
              createParticles(e.clientX, e.clientY);
            }}
          >
            <div className="animate-heartbeat group-hover:scale-125 transition-transform duration-300">
              <Heart className="w-16 h-16 group-hover:drop-shadow-2xl" fill="hsl(var(--romantic-pink))" stroke="none" />
            </div>
          </div>

          {/* Floating Stars */}
          <div className="absolute top-1/4 left-8 animate-float cursor-pointer" onClick={(e) => {
            e.stopPropagation();
            createParticles(e.clientX, e.clientY);
          }}>
            <Star className="w-8 h-8 text-accent fill-accent animate-twinkle" />
          </div>
          <div className="absolute bottom-1/4 right-16 animate-float-slow cursor-pointer" onClick={(e) => {
            e.stopPropagation();
            createParticles(e.clientX, e.clientY);
          }}>
            <Sparkles className="w-10 h-10 text-primary animate-twinkle" />
          </div>

          {/* Heart with Ribbon - First Screen Special Animation */}
          {currentIndex === 0 && !isHeartOpened && (
            <div 
              className="absolute inset-0 flex items-center justify-center heart-container" 
              style={{ 
                zIndex: 50,
                isolation: 'isolate',
              }}
            >
              <div className="relative flex items-center justify-center">
                {/* Complete Heart - Fully Visible */}
                <div className="relative animate-heartbeat">
                  <Heart 
                    className="w-64 h-64 md:w-96 md:h-96" 
                    fill="hsl(var(--romantic-pink))" 
                    stroke="hsl(var(--romantic-pink-dark))"
                    strokeWidth={3}
                    style={{
                      filter: "drop-shadow(0 0 40px hsl(var(--romantic-pink) / 0.8)) drop-shadow(0 0 20px hsl(var(--romantic-pink) / 0.6))",
                    }}
                  />
                </div>
                
                {/* Ribbon Image - On Top */}
                <div 
                  className="ribbon absolute top-0 left-1/2 cursor-pointer z-40 transition-all duration-600 ease-out"
                  onClick={handleRibbonClick}
                  style={{
                    transform: isRibbonVisible 
                      ? "translateX(-50%) translateY(-2rem) scale(1)" 
                      : "translateX(-50%) translateY(-2rem) scale(0.8)",
                    opacity: isRibbonVisible ? 1 : 0,
                    pointerEvents: isRibbonVisible ? 'auto' : 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (isRibbonVisible) {
                      e.currentTarget.style.transform = "translateX(-50%) translateY(-2rem) scale(1.1)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (isRibbonVisible) {
                      e.currentTarget.style.transform = "translateX(-50%) translateY(-2rem) scale(1)";
                    }
                  }}
                >
                  <img 
                    src="/ribbon.png" 
                    alt="Ribbon" 
                    className="w-auto h-32 md:h-40 object-contain animate-ribbon-sway"
                    style={{
                      filter: "drop-shadow(0 4px 20px hsl(340 82% 52% / 0.6)) drop-shadow(0 2px 10px hsl(340 82% 52% / 0.4)) brightness(1.1)",
                    }}
                  />
                  {/* Click hint */}
                  {isRibbonVisible && (
                    <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <p className="text-sm text-primary/80 animate-pulse">Click the ribbon ♥</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Content Screen */}
          <div className="relative p-12 md:p-16 min-h-[600px] flex flex-col items-center justify-center text-center">
            <div 
              className={`space-y-6 max-w-2xl transition-all duration-700 ${
                isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"
              } ${
                currentIndex === 0 && !isHeartOpened ? "opacity-0 pointer-events-none scale-90" : "opacity-100 scale-100"
              }`}
            >
              {/* Heart Door Opening Animation - shown during transition */}
              {currentIndex === 0 && isHeartOpened && (
                <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none" style={{ perspective: '1000px' }}>
                  <div className="relative" style={{ width: '256px', height: '256px', transformStyle: 'preserve-3d' }}>
                    {/* Left half opening */}
                    <div 
                      className="absolute inset-0 animate-heart-door-left"
                      style={{
                        clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)',
                        transformOrigin: 'right center',
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      <Heart 
                        className="w-64 h-64 md:w-80 md:h-80" 
                        fill="hsl(var(--romantic-pink))" 
                        stroke="hsl(var(--romantic-pink-dark))"
                        strokeWidth={2}
                        style={{
                          filter: "drop-shadow(0 0 50px hsl(var(--romantic-pink) / 0.6))",
                        }}
                      />
                    </div>
                    {/* Right half opening */}
                    <div 
                      className="absolute inset-0 animate-heart-door-right"
                      style={{
                        clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)',
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      <Heart 
                        className="w-64 h-64 md:w-80 md:h-80" 
                        fill="hsl(var(--romantic-pink))" 
                        stroke="hsl(var(--romantic-pink-dark))"
                        strokeWidth={2}
                        style={{
                          filter: "drop-shadow(0 0 50px hsl(var(--romantic-pink) / 0.6))",
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Avatar Image on certain screens */}
              {(currentIndex === 0 || currentIndex === screens.length - 1) && (
                <div className="mb-8 flex justify-center">
                  <div 
                    className="cursor-pointer group"
                    onClick={(e) => {
                      e.stopPropagation();
                      createParticles(e.clientX, e.clientY);
                    }}
                  >
                    <img
                      src={currentIndex === 0 && isHeartOpened ? "/pic.jpeg" : hijabiGirl}
                      alt="Emaan"
                      className="w-40 h-40 rounded-full object-cover animate-float border-4 border-primary/30 group-hover:scale-110 group-hover:border-primary/60 transition-all duration-300"
                      style={{ boxShadow: "var(--shadow-glow)" }}
                    />
                  </div>
                </div>
              )}

              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight animate-fade-scale">
                {currentScreen.title}
                {currentScreen.nickname && (
                  <span className="text-shimmer inline-block hover:scale-110 transition-transform cursor-pointer"> {currentScreen.nickname}</span>
                )}
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto">
                {currentScreen.message}
              </p>

              {currentScreen.dua && (() => {
                // Parse dua: Arabic, transliteration, and translation
                const parts = currentScreen.dua.split('\n');
                const arabic = parts[0]?.trim() || '';
                const transliteration = parts[1]?.trim().replace(/^\(|\)$/g, '') || '';
                const translation = parts[2]?.trim().replace(/^["']|["']$/g, '') || '';
                
                return (
                  <div className="mt-6 space-y-4 max-w-2xl mx-auto">
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <Sparkles className="w-5 h-5 text-primary animate-twinkle" />
                      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                      <Sparkles className="w-5 h-5 text-primary animate-twinkle" />
                    </div>
                    
                    {/* Arabic Text */}
                    {arabic && (
                      <p 
                        className="text-2xl md:text-3xl font-bold text-primary text-center leading-relaxed mb-2"
                        dir="rtl"
                        style={{
                          fontFamily: "'Amiri', 'Noto Sans Arabic', 'Arial', sans-serif",
                          letterSpacing: "0.05em",
                          textShadow: "0 2px 12px hsl(340 82% 52% / 0.4), 0 0 20px hsl(340 82% 52% / 0.2)",
                        }}
                      >
                        {arabic}
                      </p>
                    )}
                    
                    {/* Transliteration */}
                    {transliteration && (
                      <p className="text-sm md:text-base text-muted-foreground/80 text-center italic font-light mb-1">
                        {transliteration}
                      </p>
                    )}
                    
                    {/* English Translation */}
                    {translation && (
                      <p className="text-base md:text-lg text-foreground text-center leading-relaxed font-medium">
                        {translation}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-center gap-3 mt-3">
                      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                      <Sparkles className="w-5 h-5 text-primary animate-twinkle" />
                    </div>
                  </div>
                );
              })()}

              {currentScreen.footer && (
                <p className="text-xl font-semibold text-foreground mt-6">
                  {currentScreen.footer}
                </p>
              )}

              <p className="text-sm text-muted-foreground/60 mt-8">{currentScreen.hint}</p>
            </div>
          </div>

          {/* Back Button */}
          {currentIndex > 0 && (
            <Button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute top-6 left-6 rounded-full px-4 py-2 font-semibold z-30"
              style={{
                background: "var(--gradient-romantic)",
                boxShadow: "var(--shadow-romantic)",
              }}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          )}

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
            disabled={showConfetti || (currentIndex === 0 && !isHeartOpened)}
            className="absolute bottom-6 right-6 rounded-full px-6 py-3 font-semibold z-30"
            style={{
              background: "var(--gradient-romantic)",
              boxShadow: "var(--shadow-romantic)",
            }}
          >
            {currentIndex === screens.length - 1 ? "Finished" : "Next"}
          </Button>
        </div>
      </div>

      {/* Balloon Animation - Flying from bottom to top */}
      {showBalloons && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {/* Balloon 1 */}
          <div
            className="absolute animate-balloon-fly"
            style={{
              left: "20%",
              bottom: "-10%",
              animationDelay: "0s",
              animationDuration: "8s",
            }}
          >
            <img
              src="/b1.png"
              alt="Balloon 1"
              className="w-24 h-32 md:w-32 md:h-40 object-contain drop-shadow-lg"
            />
          </div>
          
          {/* Balloon 2 */}
          <div
            className="absolute animate-balloon-fly"
            style={{
              left: "70%",
              bottom: "-10%",
              animationDelay: "1s",
              animationDuration: "9s",
            }}
          >
            <img
              src="/b2.png"
              alt="Balloon 2"
              className="w-24 h-32 md:w-32 md:h-40 object-contain drop-shadow-lg"
            />
          </div>
          
          {/* Additional balloons for more effect */}
          <div
            className="absolute animate-balloon-fly"
            style={{
              left: "45%",
              bottom: "-10%",
              animationDelay: "0.5s",
              animationDuration: "8.5s",
            }}
          >
            <img
              src="/b1.png"
              alt="Balloon"
              className="w-20 h-28 md:w-28 md:h-36 object-contain drop-shadow-lg opacity-80"
            />
          </div>
          
          <div
            className="absolute animate-balloon-fly"
            style={{
              left: "10%",
              bottom: "-10%",
              animationDelay: "1.5s",
              animationDuration: "9.5s",
            }}
          >
            <img
              src="/b2.png"
              alt="Balloon"
              className="w-20 h-28 md:w-28 md:h-36 object-contain drop-shadow-lg opacity-80"
            />
          </div>
          
          <div
            className="absolute animate-balloon-fly"
            style={{
              left: "80%",
              bottom: "-10%",
              animationDelay: "2s",
              animationDuration: "10s",
            }}
          >
            <img
              src="/b1.png"
              alt="Balloon"
              className="w-20 h-28 md:w-28 md:h-36 object-contain drop-shadow-lg opacity-80"
            />
          </div>
        </div>
      )}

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
