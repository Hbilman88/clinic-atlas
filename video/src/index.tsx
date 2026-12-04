import React from "react";
import { Composition, registerRoot, staticFile } from "remotion";
import { ClinicReel } from "./ClinicReel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DentalReel"
        component={ClinicReel}
        durationInFrames={300}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          images: [
            staticFile("dental-hero.jpg"),
            staticFile("pillar-3d-scan.jpg"),
            staticFile("treatment-aligners.jpg"),
            staticFile("pillar-lounge.jpg"),
          ],
        }}
      />
      <Composition
        id="PhysioReel"
        component={ClinicReel}
        durationInFrames={230}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          images: [
            staticFile("physio-hero.jpg"),
            staticFile("treatment-physio-manual.jpg"),
            staticFile("pillar-lounge.jpg"),
          ],
        }}
      />
    </>
  );
};

registerRoot(RemotionRoot);
