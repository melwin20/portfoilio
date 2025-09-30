import Particles, { initParticlesEngine } from "@tsparticles/react"
import { loadFull } from "tsparticles"
import { useEffect, useMemo, useState } from "react"
import { Container } from "./styles";
import { Hero } from "../Hero/Hero";
import { About } from "../About/About";
import { Experience } from "../Experience/Experience";
import { Contact } from "../Contact/Contact";
import { Project } from "../Project/Project";


export function Main() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadFull(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = async (container?: any): Promise<void> => {
    console.log(container);
  };

  const options = useMemo(
    () => ({
      background: {
        color: {
          value: "transparent",
        },
      },
      fullScreen: {
        enable: true,
        zIndex: -1,
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push",
          },
          onHover: {
            enable: true,
            mode: "bubble",
          },
        },
        modes: {
          push: {
            quantity: 4,
          },
          bubble: {
            distance: 200,
            duration: 2,
            opacity: 0.8,
            size: 40,
          },
        },
      },
      particles: {
        color: {
          value: ["#61dafb", "#f7df1e", "#e34f26", "#1572b6", "#3178c6", "#4fc08d", "#7952b3", "#ff6b6b"],
        },
        links: {
          color: "#ffffff",
          distance: 150,
          enable: false,
          opacity: 0.5,
          width: 1,
        },
        move: {
          direction: "none" as const,
          enable: true,
          outModes: {
            default: "bounce" as const,
          },
          random: false,
          speed: 2,
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 25,
        },
        opacity: {
          value: 1,
          animation: {
            enable: true,
            speed: 1,
            sync: false,
          },
        },
        rotate: {
          animation: {
            enable: true,
            speed: 5,
            sync: false,
          },
          direction: "random" as const,
          value: 0,
        },
        shape: {
          type: ["circle", "triangle", "polygon"],
          polygon: {
            sides: 6,
          },
        },
        size: {
          value: { min: 16, max: 24 },
        },
      },
      detectRetina: true,
    }),
    [],
  );

  if (!init) return null;

  return (
    <Container>
      {/* <Particles
        id="tsparticles"
        particlesLoaded={particlesLoaded}
        options={options}
      /> */}
      <Hero></Hero>
      <About></About>
      <Experience></Experience>
      <Project></Project>
      {/* <Contact></Contact> */}
    </Container>
  );
}