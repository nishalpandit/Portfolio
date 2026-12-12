import { Component, lazy, Suspense, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolio2026 as data } from "../data/portfolio2026";
import { Action, CopyEmail } from "./controls";
const Scene = lazy(() => import("./HeroScene3D"));
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Hero() {
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  return (
    <section id="home" className="hero">
      <motion.div
        className="intro"
        initial={reduced ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="byline">
          <img src={import.meta.env.BASE_URL + "nihal_processed.jpg"} alt="" />
          <span>FULL-STACK PYTHON DEVELOPER</span>
        </div>
        <h1>
          Nishal
          <br />
          <em>
            Pandit<span>.</span>
          </em>
        </h1>
        <p>{data.profile.bio}</p>
        <div className="actions">
          <Action href="#work">Explore 2026 Work ↘</Action>
          <CopyEmail />
        </div>
        <small className="location">⌖ &nbsp; {data.profile.location}</small>
      </motion.div>
      <figure className="stage">
        <div className="stage-head">
          <span>FIG. 01</span> TOPOGRAPHIC SURFACE
        </div>
        <div
          className={"viewport " + (ready && !failed ? "rendered" : "")}
          aria-hidden="true"
        >
          {!reduced && !failed && (
            <SceneBoundary>
              <Suspense fallback={null}>
                <Scene
                  onReady={() => setReady(true)}
                  onFailure={() => setFailed(true)}
                />
              </Suspense>
            </SceneBoundary>
          )}
        </div>
        <figcaption>
          <b /> Procedural terrain <span>GLSL / 3D</span>
        </figcaption>
      </figure>
    </section>
  );
}
