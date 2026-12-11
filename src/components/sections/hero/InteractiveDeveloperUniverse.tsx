import { TechIcon } from "@/components/ui/TechIcon";
import type { IconName } from "@/content/types";

const ORBIT_TECH: { label: string; icon: IconName; position: string; delay: string }[] = [
  { label: "React", icon: "react", position: "universe-tech--react", delay: "0s" },
  { label: "JavaScript", icon: "javascript", position: "universe-tech--js", delay: "-1.8s" },
  { label: "PHP", icon: "php", position: "universe-tech--php", delay: "-3.2s" },
  { label: "WordPress", icon: "wordpress", position: "universe-tech--wordpress", delay: "-2.4s" },
  { label: "Laravel", icon: "laravel", position: "universe-tech--laravel", delay: "-4.1s" },
  { label: "TypeScript", icon: "nextjs", position: "universe-tech--ts", delay: "-0.9s" },
];

/** Decorative CSS-driven 3D developer workspace. All visuals are hidden from assistive technology. */
export function InteractiveDeveloperUniverse() {
  return (
    <div className="developer-universe" aria-hidden="true">
      <div className="universe-glow" />
      <div className="universe-grid" />
      <div className="universe-orbit universe-orbit--one" />
      <div className="universe-orbit universe-orbit--two" />
      <div className="universe-orbit universe-orbit--three" />

      <div className="universe-laptop-float">
        <div className="universe-laptop">
          <div className="universe-screen">
            <div className="universe-screen-top">
              <span /><span /><span />
              <i>parth.dev / workspace</i>
            </div>
            <div className="universe-editor">
              <div className="universe-editor-rail"><b>⌘</b><b>⌁</b><b>▤</b><b>⚙</b></div>
              <div className="universe-code">
                <span className="universe-code-muted">01</span><span className="universe-code-purple">const</span> developer = <span className="universe-code-green">"Parth"</span>;
                <span className="universe-code-muted">02</span><span className="universe-code-purple">function</span> <span className="universe-code-blue">build</span>() &#123;
                <span className="universe-code-muted">03</span>  create(<span className="universe-code-green">"great experiences"</span>);
                <span className="universe-code-muted">04</span>  ship(<span className="universe-code-green">"to the world"</span>);
                <span className="universe-code-muted">05</span>&#125;
                <span className="universe-code-muted">06</span><span className="universe-code-blue">build</span>(); <span className="universe-caret" />
              </div>
            </div>
            <div className="universe-screen-status"><span>● SYSTEM ONLINE</span><span>UTF-8&nbsp; · &nbsp;MAIN</span></div>
          </div>
          <div className="universe-laptop-base"><span /></div>
        </div>
      </div>

      <div className="universe-float-card universe-float-card--api">
        <span className="universe-card-icon">⌘</span><span><b>API connected</b><small>Systems working together</small></span><i />
      </div>
      <div className="universe-float-card universe-float-card--deploy">
        <span className="universe-deploy-mark">↗</span><span><b>Deploy successful</b><small>Ready for the world</small></span>
      </div>
      {ORBIT_TECH.map((tech) => (
        <div key={tech.label} className={`universe-tech ${tech.position}`} style={{ animationDelay: tech.delay }}>
          <TechIcon name={tech.icon} className="size-6" />
          <span>{tech.label}</span>
        </div>
      ))}
      <span className="universe-particle universe-particle--one" />
      <span className="universe-particle universe-particle--two" />
      <span className="universe-particle universe-particle--three" />
      <span className="universe-particle universe-particle--four" />
      <div className="universe-caption"><span /> CREATING WHAT'S NEXT</div>
    </div>
  );
}
