import {
  Eye,
  Microscope,
  Brain,
  Activity,
} from "lucide-react";

export const modules = [
  {
    number: "01",
    title: "3D Eye Anatomy",
    subtitle: "Explore every structure",
    description: "Explore human eye anatomy through interactive 3D models.",
    icon: Eye,
    color: "#52d9ff",
    href: "/anatomy",
  },
  {
    number: "02",
    title: "Phaco Surgery",
    subtitle: "Understand every step",
    description: "Understand cataract surgery through visual explanations.",
    icon: Microscope,
    color: "#ad9aff",
    href: "/phaco",
  },
  {
    number: "03",
    title: "Retina",
    subtitle: "Posterior segment",
    description: "Explore retinal anatomy and important diseases.",
    icon: Activity,
    color: "#5ce4b1",
    href: "/retina",
  },
  {
    number: "04",
    title: "Glaucoma",
    subtitle: "Ocular pressure",
    description: "Understand aqueous dynamics and glaucoma.",
    icon: Brain,
    color: "#ffc879",
    href: "/glaucoma",
  },
];