import { tx, type Text } from "@/lib/lang";

export type CertGroup = "professional" | "academic" | "course" | "award";

/** Qué tipo de credencial es. Las insignias de AWS Academy no son certificaciones profesionales de AWS. */
export const certKinds: Record<CertGroup, Text> = {
  professional: tx("Certificación profesional", "Professional certification"),
  academic: tx("Insignia académica", "Academic badge"),
  course: tx("Mentoría técnica", "Technical mentoring"),
  award: tx("Examen nacional de egreso", "National graduation exam"),
};

export interface Certification {
  title: string;
  /** Nombre corto que se lee en la tarjeta */
  short: string | Text;
  /** Logo de la cinta de tecnologías */
  logo?: string;
  issuer: string;
  group: CertGroup;
  program?: Text;
  date: Text;
  hours?: number;
  credentialId?: string;
  credentialUrl?: string;
  color: "orange" | "red" | "blue" | "green";
  description: Text;
}

export const certifications: Certification[] = [
  {
    title: "Scrum Fundamentals Certified (SFC™)",
    short: "Scrum Fundamentals Certified (SFC™)",
    issuer: "SCRUMstudy",
    group: "professional",
    date: tx("Octubre 2026", "October 2026"),
    credentialId: "1198597",
    credentialUrl: "/certificados/scrum-fundamentals-certified.pdf",
    color: "blue",
    description: tx(
      "Fundamentos de Scrum: roles, eventos y artefactos del marco ágil, aplicados a proyectos de software por etapas.",
      "Scrum fundamentals: roles, events and artifacts of the agile framework, applied to phased software projects."
    ),
  },
  {
    title: "EGEL-CENEVAL: Testimonio de Desempeño Sobresaliente",
    short: tx("Desempeño Sobresaliente EGEL", "Outstanding Performance, EGEL"),
    issuer: "CENEVAL",
    group: "award",
    date: tx("Octubre 2026", "October 2026"),
    // Copia sin folio, QR ni cadena de verificación: son datos personales
    credentialUrl: "/certificados/ceneval-desempeno-sobresaliente.jpg",
    color: "blue",
    description: tx(
      "Testimonio de Desempeño Sobresaliente en el Examen General para el Egreso de la Licenciatura en Ingeniería Computacional.",
      "Outstanding Performance award in Mexico's national graduation exam for Computer Engineering."
    ),
  },
  {
    title: "AWS Academy Graduate – Cloud Foundations – Training Badge",
    short: "Cloud Foundations",
    logo: "AWS",
    issuer: "AWS Academy",
    group: "academic",
    date: tx("Abril 2026", "April 2026"),
    hours: 20,
    credentialUrl: "https://www.credly.com/badges/68247b0a-7dd4-44d5-a0a9-deed194e7e21/public_url",
    color: "orange",
    description: tx(
      "Fundamentos de cómputo en la nube: infraestructura global, servicios principales (EC2, S3, RDS, IAM), arquitectura, seguridad y modelos de precios.",
      "Cloud computing fundamentals: global infrastructure, core services (EC2, S3, RDS, IAM), architecture, security and pricing models."
    ),
  },
  {
    title: "AWS Academy Graduate – Cloud Operations – Training Badge",
    short: "Cloud Operations",
    logo: "AWS",
    issuer: "AWS Academy",
    group: "academic",
    date: tx("Noviembre 2026", "November 2026"),
    hours: 40,
    credentialUrl: "https://www.credly.com/badges/08f80d7a-cd67-4fbe-a649-ab5b588ea4d2/public_url",
    color: "orange",
    description: tx(
      "Operación de cargas de trabajo en AWS: automatización, infraestructura como código, monitoreo con CloudWatch, alta disponibilidad, escalado y costos.",
      "Running workloads on AWS: automation, infrastructure as code, CloudWatch monitoring, high availability, scaling and costs."
    ),
  },
  {
    title: "AWS Academy Graduate – Cloud Security Foundations – Training Badge",
    short: "Cloud Security Foundations",
    logo: "AWS",
    issuer: "AWS Academy",
    group: "academic",
    date: tx("Noviembre 2026", "November 2026"),
    hours: 20,
    credentialUrl: "https://www.credly.com/badges/7c624bcf-6cb2-4fb2-a2bb-d44ffdec61c7/public_url",
    color: "green",
    description: tx(
      "Seguridad en AWS: responsabilidad compartida, IAM, cifrado, seguridad de redes, monitoreo, detección de incidentes y cumplimiento.",
      "Security on AWS: shared responsibility, IAM, encryption, network security, monitoring, incident detection and compliance."
    ),
  },
  {
    title: "Oracle Cloud Foundations",
    short: "Oracle Cloud Foundations",
    logo: "Oracle Cloud",
    issuer: "Oracle",
    group: "course",
    program: tx("Programa de Mentorías Oracle", "Oracle Mentoring Program"),
    date: "2025",
    color: "red",
    description: tx(
      "Participación en el programa de mentorías de Oracle sobre Oracle Cloud Infrastructure: conceptos de nube, cómputo, almacenamiento y redes.",
      "Participation in Oracle's mentoring program on Oracle Cloud Infrastructure: cloud concepts, compute, storage and networking."
    ),
  },
];
