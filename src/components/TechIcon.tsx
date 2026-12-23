import {
  SiNodedotjs,
  SiTypescript,
  SiMongodb,
  SiExpress,
  SiPostgresql,
  SiTailwindcss,
  SiNextdotjs,
  SiGo,
  SiGin,
  SiDocker,
  SiRedis,
  SiReact,
  SiReactrouter,
  SiSocketdotio as SiWebsocket,
  SiPython,
  SiNumpy,
  SiJupyter,
  SiFlask,
  SiLaravel,
  SiSharp,
} from "react-icons/si";

const techMap: Record<string, JSX.Element> = {
  "Node.js": <SiNodedotjs />,
  TypeScript: <SiTypescript />,
  MongoDB: <SiMongodb />,
  "Express.js": <SiExpress />,
  PostgreSQL: <SiPostgresql />,
  "Tailwind CSS": <SiTailwindcss />,
  "Next.js": <SiNextdotjs />,
  Go: <SiGo />,
  Gin: <SiGin />,
  Docker: <SiDocker />,
  Redis: <SiRedis />,
  React: <SiReact />,
  "React-Native": <SiReact />,
  WebSocket: <SiWebsocket />,
  "React Router": <SiReactrouter />,
  Python: <SiPython />,
  NumPy: <SiNumpy />,
  Jupyter: <SiJupyter />,
  Flask: <SiFlask />,
  Laravel: <SiLaravel />,
  "C#": <SiSharp />,
};

export default function TechIcon({ tech }: { tech: string }) {
  const icon = techMap[tech];

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E6F0] bg-gray-50 px-2 py-1 text-[11px] font-medium text-[#64748B] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
      title={tech}
    >
      {icon ? <span className="text-sm">{icon}</span> : null}
      {tech}
    </span>
  );
}
