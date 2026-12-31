import { tx, type Text } from "@/lib/lang";

export interface EngineeringArea {
  title: Text;
  icon: "process" | "database" | "quality" | "systems" | "cloud";
  color: string;
  topics: Text[];
  /** Dónde lo ha aplicado o estudiado. */
  proof: Text;
}

export const engineeringAreas: EngineeringArea[] = [
  {
    title: tx("Ingeniería de software", "Software engineering"),
    icon: "process",
    color: "from-indigo-500 to-blue-500",
    topics: [
      tx("Ciclo de vida del desarrollo", "Software development life cycle"),
      tx("Ingeniería de requerimientos", "Requirements engineering"),
      tx("Arquitectura de software", "Software architecture"),
      tx("Programación orientada a objetos", "Object-oriented programming"),
      tx("Metodologías ágiles", "Agile methodologies"),
    ],
    proof: tx("Aplicado con clientes, de los requerimientos a producción. Certificado en fundamentos de Scrum.", "Applied with clients, from requirements to production. Certified in Scrum fundamentals."),
  },
  {
    title: tx("Ingeniería de bases de datos", "Database engineering"),
    icon: "database",
    color: "from-emerald-500 to-teal-500",
    topics: [tx("Diseño de bases de datos", "Database design"), tx("Bases de datos relacionales", "Relational databases"), "SQL", tx("Modelado de datos", "Data modeling")],
    proof: tx("PostgreSQL con permisos por rol en el sistema notarial; replicación entre 4 nodos en NovaPOS.", "PostgreSQL with role-based access in the notary system; replication across 4 nodes in NovaPOS."),
  },
  {
    title: tx("Calidad de software", "Software quality"),
    icon: "quality",
    color: "from-purple-500 to-fuchsia-500",
    topics: [
      tx("Pruebas de software", "Software testing"),
      tx("Aseguramiento de calidad", "Quality assurance"),
      tx("Documentación", "Software documentation"),
      tx("Mantenibilidad", "Maintainability"),
      "ISO/IEC 25000",
      "ISO/IEC 25010",
    ],
    proof: tx("Pruebas automatizadas con pytest y Vitest en proyectos académicos. Normas ISO como formación universitaria.", "Automated tests with pytest and Vitest in academic projects. ISO standards as university training."),
  },
  {
    title: tx("Sistemas e infraestructura", "Systems & infrastructure"),
    icon: "systems",
    color: "from-orange-500 to-rose-500",
    topics: [tx("Sistemas operativos", "Operating systems"), tx("Redes de computadoras", "Computer networks"), tx("Virtualización", "Virtualization"), "Linux", tx("Infraestructura", "Infrastructure")],
    proof: tx("Redes con VLAN y ACL en Cisco Packet Tracer; seguridad en Linux durante el intercambio en Granada.", "Networks with VLANs and ACLs in Cisco Packet Tracer; Linux security during the exchange in Granada."),
  },
  {
    title: tx("Ingeniería en la nube", "Cloud engineering"),
    icon: "cloud",
    color: "from-sky-500 to-indigo-500",
    topics: [tx("Computación en la nube", "Cloud computing"), tx("Despliegue", "Deployment"), tx("Contenedores", "Containerization"), tx("Gestión de infraestructura", "Infrastructure management")],
    proof: tx("80 horas de AWS Academy, proyectos en producción sobre Vercel y Docker en proyectos académicos.", "80 hours of AWS Academy, production projects on Vercel and Docker in academic projects."),
  },
];
