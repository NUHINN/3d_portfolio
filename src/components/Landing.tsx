import { PropsWithChildren } from "react";
import { profile } from "../data/profile";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {profile.name.first}
              <br />
              <span>{profile.name.last}</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>{profile.rolePrefix}</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">{profile.roleSolid}</div>
              <div className="landing-h2-2">{profile.roleGradient}</div>
            </h2>
            <h2 className="landing-info-solid">
              <div className="landing-h2-info">{profile.roleSolid}</div>
              <div className="landing-h2-info-1">{profile.roleGradient}</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
