import HeroImage from "../assets/images/hero-profile.jpg";
import DockerLogo from "../assets/images/docker-mark-blue.svg";
import NodejsLogo from "../assets/images/nodejs.svg";
import PostgresqlLogo from "../assets/images/postgresql.png";
import ReactLogo from "../assets/images/react.svg";
import TailwindLogo from "../assets/images/tailwindcss.svg";
import TypescriptLogo from "../assets/images/typescript.svg";

export default function Hero() {
  return (
    <>
      {/* temporary pb-32 */}
      <section className="container mx-auto px-4 pt-32 pb-32 2xl:pt-56">
        <div className="flex flex-col gap-8 md:flex-row-reverse">
          {/* image */}
          <div className="mx-auto h-[200px] min-h-[200px] w-full max-w-[450px] min-w-[250px] rounded-md bg-gradient-to-br from-indigo-600 to-pink-500 p-1 md:mt-8 md:mr-8 md:h-[300px] md:max-w-[300px]">
            <div className="flex h-full w-full flex-1 flex-col items-center justify-center gap-4 rounded-md bg-black/50">
              {/* actual image */}
              <div className="h-[80px] w-[80px] overflow-hidden rounded-full border-2">
                <img
                  src={HeroImage}
                  alt="hero"
                  className="w-full max-w-full object-cover"
                />
              </div>
              <div className="flex items-center gap-4">
                <div className="h-2.5 w-2.5 rounded-full bg-green-500">
                  <div className="h-2.5 w-2.5 animate-ping rounded-full bg-green-500"></div>
                </div>
                <span className="text-center text-xs">
                  Open to internships <br /> & freelance work
                </span>
              </div>
            </div>
          </div>

          {/* content */}
          <div className="mt-6 md:mt-0">
            <h2 className="text-fluid-subheading">Hi, I'm George Pe &mdash;</h2>
            <h1 className="text-fluid-heading w-full max-w-max bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text py-4 leading-none text-transparent">
              Aspiring Software Engineer
            </h1>
            <p className="mt-6 max-w-xl leading-7">
              IT student building thoughtful software and delightful user
              experiences. I code full-stack apps, automate workflows, and love
              turning ideas into polished products.
            </p>

            <div className="mt-8 flex gap-3">
              <a
                href="#projects"
                className="btn bg-indigo-600 hover:bg-indigo-500"
              >
                See my work
              </a>
              <a
                href="#projects"
                className="btn border border-slate-700 hover:bg-slate-800"
              >
                Contact me
              </a>
            </div>
            <div className="mt-16 flex items-center gap-4 text-slate-400">
              <span className="font-medium">Tech Stack:</span>
              <div className="flex flex-wrap items-center gap-6">
                <img src={ReactLogo} alt="React" className="h-8 w-8" />
                <img
                  src={TypescriptLogo}
                  alt="TypeScript"
                  className="h-6 w-6"
                />
                <img
                  src={NodejsLogo}
                  alt="Node.js"
                  className="h-6 w-auto object-contain"
                />
                <img
                  src={TailwindLogo}
                  alt="Tailwind CSS"
                  className="h-8 w-8"
                />
                <img
                  src={PostgresqlLogo}
                  alt="PostgreSQL"
                  className="h-8 w-8"
                />
                <img src={DockerLogo} alt="Docker" className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
