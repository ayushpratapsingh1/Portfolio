import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useMotion } from "../motion";
import TechIcon from "./TechIcon";

export function Reveal({ children, delay = 0, y = 34, className, as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

export function SplitTitle({ text, className, delay = 0, id }) {
  const words = text.split(" ");
  return (
    <h1 id={id} className={className}>
      <span className="sr">{text}</span>
      {words.map((word, w) => (
        <span className="word" key={`${word}-${w}`} aria-hidden="true">
          {Array.from(word).map((char, c) => (
            <motion.span
              key={c}
              className="char"
              initial={{ opacity: 0, y: "110%", rotateX: -80 }}
              animate={{ opacity: 1, y: "0%", rotateX: 0 }}
              transition={{ duration: 0.8, delay: delay + (w * 6 + c) * 0.035, ease: [0.22, 1, 0.36, 1] }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export function TiltCard({ children, className = "", as = "div", ...rest }) {
  const ref = useRef(null);
  const { motion: on } = useMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 180, damping: 18 });
  const Tag = motion[as];

  function onMove(event) {
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    mx.set(x);
    my.set(y);
    ref.current.style.setProperty("--sx", `${x * 100}%`);
    ref.current.style.setProperty("--sy", `${y * 100}%`);
  }

  function onLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <Tag
      ref={ref}
      className={`tilt ${className}`}
      style={on ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Magnetic({ children, strength = 0.28 }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 220, damping: 15 });
  const y = useSpring(0, { stiffness: 220, damping: 15 });

  function onMove(event) {
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * strength);
    y.set((event.clientY - rect.top - rect.height / 2) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span ref={ref} className="magnetic" style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}

export function CountUp({ to, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const { motion: on } = useMotion();
  const [value, setValue] = useState(on ? 0 : to);

  useEffect(() => {
    if (!inView) return undefined;
    if (!on) {
      setValue(to);
      return undefined;
    }
    const controls = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: setValue });
    return () => controls.stop();
  }, [inView, on, to]);

  return <span ref={ref}>{value.toFixed(decimals)}{suffix}</span>;
}

export function Terminal({ lines }) {
  const { motion: on } = useMotion();
  const [shown, setShown] = useState(on ? [] : lines);
  const [typing, setTyping] = useState("");

  useEffect(() => {
    if (!on) {
      setShown(lines);
      setTyping("");
      return undefined;
    }
    let cancelled = false;
    const timers = [];
    const wait = (ms) => new Promise((resolve) => { timers.push(window.setTimeout(resolve, ms)); });

    async function run() {
      while (!cancelled) {
        setShown([]);
        for (const line of lines) {
          if (line.cmd) {
            for (let i = 1; i <= line.text.length && !cancelled; i += 1) {
              setTyping(line.text.slice(0, i));
              await wait(38);
            }
            await wait(260);
            setTyping("");
          }
          if (cancelled) return;
          setShown((current) => [...current, line]);
          await wait(line.cmd ? 120 : 340);
        }
        await wait(4200);
      }
    }
    run();
    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [on, lines]);

  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal-bar">
        <span /><span /><span />
        <p>ayush@platform: ~</p>
      </div>
      <div className="terminal-body">
        {shown.map((line, index) => (
          <p key={index} className={line.cmd ? "cmd" : `out ${line.tone || ""}`}>
            {line.cmd ? <b>$ </b> : null}{line.text}
          </p>
        ))}
        {on ? <p className="cmd"><b>$ </b>{typing}<i className="caret" /></p> : null}
      </div>
    </div>
  );
}

export function Marquee({ items, reverse = false }) {
  return (
    <div className={reverse ? "marquee reverse" : "marquee"} aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`}><TechIcon name={item} className="marquee-icon" />{item}</span>
        ))}
      </div>
    </div>
  );
}
