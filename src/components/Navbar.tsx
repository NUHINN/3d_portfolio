import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { profile } from "../data/profile";
import "./styles/Navbar.css";
import { useLoading } from "../context/LoadingProvider";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const { isLoading } = useLoading();
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      { desktop: "(min-width: 1025px)", mobile: "(max-width: 1024px)" },
      (context) => {
        const desktop = context.conditions?.desktop;
        const instance = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: desktop ? 1.7 : 0,
          smoothTouch: 0,
          speed: desktop ? 1.7 : 1,
          effects: true,
          autoResize: true,
          ignoreMobileResize: true,
        });
        smoother = instance;
        return () => instance.kill();
      }
    );

    const links = document.querySelectorAll<HTMLAnchorElement>(".header ul a");
    const navigate = (e: Event) => {
      e.preventDefault();
      const element = e.currentTarget as HTMLAnchorElement;
      const section = element.getAttribute("data-href");
      if (section) {
        if (window.innerWidth <= 1024) {
          document.querySelector(section)?.scrollIntoView({ behavior: "smooth" });
        } else {
          smoother.scrollTo(section, true, "top 80px");
        }
      }
    };
    links.forEach((element) => element.addEventListener("click", navigate));
    return () => {
      links.forEach((element) => element.removeEventListener("click", navigate));
      media.revert();
    };
  }, []);
  useEffect(() => {
    smoother?.paused(isLoading);
  }, [isLoading]);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          {profile.initials}
        </a>
        <a
          href={profile.links.linkedin}
          className="navbar-connect"
          data-cursor="disable"
          target="_blank"
          rel="noreferrer"
        >
          {profile.links.linkedinHandle}
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
