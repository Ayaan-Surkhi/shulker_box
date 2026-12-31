import Image from "next/image";
import styles from "./Art.module.scss";
import type { Metadata } from "next";
import barnsleyFernImage from "./imgs/barnsley_fern.png";
import error404Image from "./imgs/404_art.png";
import collatzImage from "./imgs/collatz_conjecture.png";
import fluidSimulationImage from "./imgs/fluid_simulation.png";
import fourierSeriesImage from "./imgs/fourier_series.png";
import geneticAlgorithmImage from "./imgs/genetic_algorithm.png";
import gravitationalAttractionImage from "./imgs/grav_attraction.png";
import maurerRoseImage from "./imgs/maurer_rose.png";
import terrainMonstersImage from "./imgs/terrain_monsters.png";

export const metadata: Metadata = {
  title: "Art | Ayaan Surkhi",
  description: "A collection of creative coding experiments by Ayaan Surkhi.",
};

const projects = [
  {
    title: "3D Perlin Noise Terrain",
    image: terrainMonstersImage,
    description:
      "A Game made with p5.js in which aliens travel through a 3D terrain (made using perlin noise), and the users score points by destroying the alien space ships",
    github: "https://github.com/Ayaan-Surkhi/Terrain-Monsters",
    sketch: "https://ayaan-surkhi.github.io/Terrain-Monsters/",
  },
    {
    title: "Fourier Series",
    image: fourierSeriesImage,
    description:
      "Pretty basic visualization of fourier series. A lot more stuff that can be added to this",
    sketch: "https://editor.p5js.org/Ayaan-Surkhi/sketches/0sXHr14Ku",
  },
  {
    title: "Smart Darts - Genetic Algorithms",
    image: geneticAlgorithmImage,
    description:
      "This is a simulation of a population of darts which evolve, trying to reach the bullseye of a dart board using a genetic algorithm.",
    github: "https://github.com/Ayaan-Surkhi/Smart-Darts",
    sketch: "https://ayaan-surkhi.github.io/Smart-Darts/",
  },
  {
    title: "Maurer Rose",
    image: maurerRoseImage,
    description:
      "Maurer Rose pattern wow!",
    sketch: "https://editor.p5js.org/Ayaan-Surkhi/sketches/GaVcBsm85",
  },
  {
    title: "Barnsley Fern",
    image: barnsleyFernImage,
    description:
      "It's crazy how easy this is to implement ",
    sketch: "https://editor.p5js.org/Ayaan-Surkhi/sketches/v2oiFRrp_",
  },
  {
    title: "Collatz Conjecture",
    image: collatzImage,
    description:
      "Another beautiful example of algorithmic botany",
    sketch: "https://editor.p5js.org/Ayaan-Surkhi/sketches/Jgpu5J-6K",
  },
    {
    title: "Fluid Simulation",
    image: fluidSimulationImage,
    description:
      "Very fun fluid simulation",
    github: "https://github.com/Ayaan-Surkhi/fluid_simulation",
    sketch: "https://editor.p5js.org/Ayaan-Surkhi/sketches/ZPcwwrNK2",
  },
  {
    title: "Gravitational Attraction and Angles",
    image: gravitationalAttractionImage,
    description:
      "Something I saw in the nature of code series @thecodingtrain",
    sketch: "https://editor.p5js.org/Ayaan-Surkhi/sketches/W-nOycyWH",
  },
  {
    title: "404 Error",
    image: error404Image,
    description:
      "Something I made for one of my projects, when I was learning about building REST APIs. The picture wasn't drawn with code, it's the eyes following the mouse",
    sketch: "https://editor.p5js.org/Ayaan-Surkhi/sketches/4sGzQp4zP",
  },
];

export default function Page() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>Creative Coding Showcase</h1>
        <p className={styles.intro}>
            Some cool art through creative coding
        </p>
      </header>

      <section className={styles.grid} aria-label="Creative coding projects">
        {projects.map((project) => (
          <article className={styles.card} key={project.title}>
            <div className={styles.preview}>
              <Image
                className={styles.previewImage}
                src={project.image}
                alt={`${project.title} project preview`}
                sizes="(max-width: 600px) calc(100vw - 2rem), (max-width: 900px) calc((100vw - 4.5rem) / 2), (min-width: 901px) calc((76rem - 3rem) / 3)"
              />
            </div>
            <div className={styles.cardContent}>
              <h2 className={styles.title}>{project.title}</h2>
              <p className={styles.description}>{project.description}</p>
              <div className={styles.links}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
                <a href={project.sketch} target="_blank" rel="noreferrer">
                  Sketch <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}