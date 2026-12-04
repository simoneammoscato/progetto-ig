import { useEffect, useState } from "react";
import { useLanguage } from "./language/LanguageContext";

type ScrollToTopProps = {
  targetRef: React.RefObject<HTMLElement | null>
}

export function ScrollToTop({targetRef}: ScrollToTopProps) {
  const {ui} = useLanguage();
  const [showButton, setShowButton] = useState(false);
  

  useEffect(() => {
    const element = targetRef.current;
    if (!element) return;

    const handleScroll = () => {setShowButton(element.getBoundingClientRect().top < -300); console.log(element.getBoundingClientRect().top)};
    
    handleScroll()

    window.addEventListener('scroll',handleScroll, {passive: true});

    return () => element.removeEventListener('scroll', handleScroll);
  },[targetRef]);

  const scrollToTop = () => targetRef.current?.scrollIntoView({behavior: "smooth", block: "start"});

  
  return (
    showButton && <button className="scroll-to-top" onClick={scrollToTop} >{ui.backToTop}</button>
  )
}