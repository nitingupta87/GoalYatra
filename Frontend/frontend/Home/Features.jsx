import { useRef } from "react";
import gsap from "gsap";

function Features() {
  const cardsRef = useRef([]);

  const handleEnter = (i) => {
    gsap.to(cardsRef.current[i], {
      rotateY: 180,
      duration: 0.8,
      ease: "power3.out",
    });
  };

  const handleLeave = (i) => {
    gsap.to(cardsRef.current[i], {
      rotateY: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  };

  const features = [
    {
      video: "/first.mp4",
      title: "Set Goals",
      description:
        "Define objectives that are Specific, Measurable, Achievable, Relevant, and Time-bound. This approach ensures clarity and commitment.",
    },
    {
      video: "/second.mp4",
      title: "Break Tasks",
      description:
        "Divide large projects into smaller, actionable steps. This reduces overwhelm and helps you build momentum one task at a time.",
    },
    {
      video: "/third.mp4",
      title: "Track Progress",
      description:
        "Visualize your growth with progress indicators and milestones. Stay motivated by seeing how far you’ve come.",
    },
  ];

  return (
    <div className="w-[full] h-[60vh] my-10 flex gap-6 px-6 rounded-xl">
      {features.map((item, index) => (
        <div
          key={index}
          className="w-full h-full [perspective:1200px]"
          onMouseEnter={() => handleEnter(index)}
          onMouseLeave={() => handleLeave(index)}
        >
          <div
            ref={(el) => (cardsRef.current[index] = el)}
            className="relative w-full h-full rounded-xl [transform-style:preserve-3d]"
          >
            <div className="absolute inset-0 rounded-xl overflow-hidden [backface-visibility:hidden]">
              <video
                src={item.video}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute inset-0 rounded-xl flex items-center justify-center bg-black text-white px-6 text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">{item.title}</h2>
                <p className="text-base font-normal">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Features;
