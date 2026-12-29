export interface TeamMember {
  id: string;
  name: string;
  position: string;
  image: string;
  linkedinUrl?: string;
  websiteUrl?: string;
  description?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "nahid",
    name: "Nahid Hossain",
    position: "Advisor",
    image: "/staff/nahid.png",
    linkedinUrl: "https://www.linkedin.com/in/nahid-hossain-mis/",
  },
  {
    id: "evan",
    name: "Evan Schaffer",
    position: "Ambassador",
    image: "/staff/evan.png",
    linkedinUrl: "https://www.linkedin.com/in/evan-schaffer-3a380b356/",
  },
  {
    id: "allison",
    name: "Allison Goade",
    position: "Ambassador",
    image: "/staff/allison.png",
    linkedinUrl: "https://www.linkedin.com/in/allison-goade/",
  },
  {
    id: "hieu",
    name: "Hieu Than",
    position: "Officer",
    image: "/staff/hieu.png",
    linkedinUrl: "https://www.linkedin.com/in/hieu-trong-than/",
  },
  {
    id: "wenzel",
    name: "Wenzel Escudero",
    position: "Officer",
    image: "/staff/wenzel.png",
    linkedinUrl: "https://www.linkedin.com/in/wenzelescudero",
    websiteUrl: "https://wnzel.com/",
    description:
      "Wenzel Escudero is a senior Computer Science student at Arizona State University focused on full-stack development. He enjoys creating tools, experimenting with emerging technologies, and contributing to projects that help students explore AI and software development.",
  },
  {
    id: "ishan",
    name: "Ishan Bansal",
    position: "Officer",
    image: "/staff/ishan.png",
    linkedinUrl: "https://www.linkedin.com/in/ishan-bansal-497368616e/",
  },
  {
    id: "chase",
    name: "Chase Miller",
    position: "Officer",
    image: "/staff/chase.png",
    linkedinUrl: "https://www.linkedin.com/in/chase-miller-399a74272/",
  },
];

export const formerMembers: TeamMember[] = [
  {
    id: "ekagra",
    name: "Ekagra",
    position: "Technology",
    image: "/staff/ekagra.png",
    websiteUrl: "https://ekagragupta.com/",
    description:
      "I'm a senior studying Computer Science @ASU. Incoming intern @Google. My interest lies in Distributed Systems and Machine Learning.",
  },
  {
    id: "joana",
    name: "Joana Choong",
    position: "Community Outreach",
    description:
      "Sophomore, major in CS . Beyond coding , I actively engage in multidisciplinary project to explore how coding connect with real world challenges.",
    image: "/staff/joana.png",
    linkedinUrl: "https://www.linkedin.com/in/joana-choong-8595b1285/",
  },
  {
    id: "sebastian",
    name: "Sebastian Abundis",
    position: "Technology",
    image: "/staff/claude.svg",
  },
];
