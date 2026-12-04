import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

interface SlideProps {
  src: string;
  direction?: "in" | "out";
}

const ArchitecturalSlide: React.FC<SlideProps> = ({ src, direction = "in" }) => {
  const frame = useCurrentFrame();
  const scale =
    direction === "in"
      ? interpolate(frame, [0, 90], [1.0, 1.06], { extrapolateRight: "clamp" })
      : interpolate(frame, [0, 90], [1.06, 1.0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#EFECE6", overflow: "hidden" }}>
      <Img
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
        }}
      />
    </AbsoluteFill>
  );
};

export const ClinicReel: React.FC<{ images: string[] }> = ({ images }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#EFECE6" }}>
      <TransitionSeries>
        {images.map((src, index) => (
          <React.Fragment key={src}>
            <TransitionSeries.Sequence durationInFrames={90}>
              <ArchitecturalSlide
                src={src}
                direction={index % 2 === 0 ? "in" : "out"}
              />
            </TransitionSeries.Sequence>
            {index < images.length - 1 && (
              <TransitionSeries.Transition
                presentation={fade()}
                timing={linearTiming({ durationInFrames: 20 })}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
