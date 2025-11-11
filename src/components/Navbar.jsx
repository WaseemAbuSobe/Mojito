import { navLinks } from "../../constans";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
function Navbar() {
  const navRef = useRef();
  useGSAP(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: navRef.current,
          start: "bottom top",
          end: "+=300",
          scrub: true,
        },
      })
      .to(
        "nav",
        {
          backgroundColor: "#00000050",
          backgroundFilter: "blur(10px)",
          duration: 2,
          borderRadius: "40px",
          width: "90%",
          y: 30,
          ease: "power2.out",
        },
        0
      );
  });
  return (
    <div id="navbar" className="w-full flex justify-center">
      <nav ref={navRef}>
        <div>
          <a href="#home" className="flex items-center gap-2">
            <img src="/images/logo.png" alt="logo" />
            <p>Valvet Pour</p>
          </a>

          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
