function useTypewriter({
  texts,
  typingSpeed = 10,
  deletingSpeed = 10,
  pause = 1500,
}) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    let timeout;
    const current = texts[index].replace(/\*/g, "");
    if (!isDeleting && charIdx < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, typingSpeed);
    } else if (!isDeleting && charIdx === current.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pause);
    } else if (isDeleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, deletingSpeed);
    } else if (isDeleting && charIdx === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setIndex((i) => (i + 1) % texts.length);
      }, 400);
    }
    return () => clearTimeout(timeout);
    // eslint-disable-next-line
  }, [charIdx, isDeleting, index, texts, typingSpeed, deletingSpeed, pause]);

  // For highlight, only show up to displayed.length
  function formatTypewriterHeading(text, shownLength) {
    let count = 0;
    const parts = text.split("*");
    return parts.map((part, i) => {
      if (count >= shownLength) return null;
      const show = part.slice(0, Math.max(0, shownLength - count));
      count += show.length;
      if (!show) return null;
      return i % 2 === 1 ? (
        <span
          key={i}
          className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2D2D] via-red-600 to-rose-500"
        >
          {show.toUpperCase()}
        </span>
      ) : (
        show.toUpperCase()
      );
    });
  }

  return {
    index,
    displayed,
    format: (text) => formatTypewriterHeading(text, displayed.length),
    isDeleting,
  };
}
