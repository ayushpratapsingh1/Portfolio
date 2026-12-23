import { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

const MotionContext = createContext({ motion: true, setMotion: () => {} });

function initial() {
  try {
    return window.localStorage.getItem("motion") !== "off";
  } catch (error) {
    return true;
  }
}

export function MotionProvider({ children }) {
  const [motion, setMotion] = useState(initial);

  useEffect(() => {
    document.documentElement.classList.toggle("motion-off", !motion);
    try {
      window.localStorage.setItem("motion", motion ? "on" : "off");
    } catch (error) {
      // storage can be blocked; the toggle still works for this visit
    }
  }, [motion]);

  return (
    <MotionContext.Provider value={{ motion, setMotion }}>
      <MotionConfig reducedMotion={motion ? "never" : "always"}>{children}</MotionConfig>
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
