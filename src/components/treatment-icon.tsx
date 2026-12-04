import {
  Activity,
  Baby,
  Bone,
  HandHeart,
  ShieldCheck,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  Waves,
  Wind,
  Zap,
} from "lucide-react";
import type { TreatmentIconName } from "@/config/clinics";

interface TreatmentIconProps {
  name: TreatmentIconName;
  className?: string;
}

export function TreatmentIcon({ name, className }: TreatmentIconProps) {
  switch (name) {
    case "implant":
      return <Stethoscope className={className} aria-hidden="true" />;
    case "aligners":
      return <Smile className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "baby":
      return <Baby className={className} aria-hidden="true" />;
    case "siren":
      return <Siren className={className} aria-hidden="true" />;
    case "bone":
      return <Bone className={className} aria-hidden="true" />;
    case "activity":
      return <Activity className={className} aria-hidden="true" />;
    case "hand-heart":
      return <HandHeart className={className} aria-hidden="true" />;
    case "waves":
      return <Waves className={className} aria-hidden="true" />;
    case "wind":
      return <Wind className={className} aria-hidden="true" />;
    case "zap":
      return <Zap className={className} aria-hidden="true" />;
  }
}
