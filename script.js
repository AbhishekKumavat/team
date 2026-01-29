import gsap from "gsap";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(SplitText);

document.addEventListener("DOMContentLoaded", () => {
  const profileImagesContainer = document.querySelector(".profile-images");
  const profileImages = document.querySelectorAll(".profile-images .img");
  const nameElements = document.querySelectorAll(".profile-names .name");
  const nameHeadings = document.querySelectorAll(".profile-names .name h1");

  nameHeadings.forEach((heading) => {
    const split = new SplitText(heading, { type: "chars" });
    split.chars.forEach((char) => {
      char.classList.add("letter");
    });
  });

  const defaultLetters = nameElements[0].querySelectorAll(".letter");
  gsap.set(defaultLetters, { y: "100%" });

  if (window.innerWidth >= 900) {
    profileImages.forEach((img, index) => {
      const correspondingName = nameElements[index + 1];
      const letters = correspondingName.querySelectorAll(".letter");

      img.addEventListener("mouseenter", () => {
        gsap.to(img, {
          width: 150,
          height: 150,
          duration: 0.6,
          ease: "elastic.out(1, 0.5)",
        });

        gsap.to(letters, {
          y: "-100%",
          ease: "back.out(1.7)",
          duration: 0.8,
          stagger: {
            each: 0.02,
            from: "center",
          },
        });

        // Add subtle glow effect
        gsap.to(img, {
          filter: "drop-shadow(0 0 20px rgba(100, 255, 218, 0.6))",
          duration: 0.3,
        });
      });

      img.addEventListener("mouseleave", () => {
        gsap.to(img, {
          width: 80,
          height: 80,
          duration: 0.6,
          ease: "elastic.out(1, 0.5)",
        });

        gsap.to(letters, {
          y: "0%",
          ease: "back.out(1.7)",
          duration: 0.8,
          stagger: {
            each: 0.02,
            from: "center",
          },
        });

        // Remove glow effect
        gsap.to(img, {
          filter: "drop-shadow(0 0 0px rgba(100, 255, 218, 0))",
          duration: 0.3,
        });
      });
    });

    profileImagesContainer.addEventListener("mouseenter", () => {
      gsap.to(defaultLetters, {
        y: "0%",
        ease: "back.out(1.7)",
        duration: 0.8,
        stagger: {
          each: 0.02,
          from: "center",
        },
      });

      // Subtle container animation
      gsap.to(profileImagesContainer, {
        scale: 1.02,
        duration: 0.5,
        ease: "power2.out",
      });
    });

    profileImagesContainer.addEventListener("mouseleave", () => {
      gsap.to(defaultLetters, {
        y: "100%",
        ease: "back.out(1.7)",
        duration: 0.8,
        stagger: {
          each: 0.02,
          from: "center",
        },
      });

      // Reset container animation
      gsap.to(profileImagesContainer, {
        scale: 1,
        duration: 0.5,
        ease: "power2.out",
      });
    });
  }
});
