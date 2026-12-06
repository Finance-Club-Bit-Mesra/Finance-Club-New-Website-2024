import finstreet from "../assets/events/finstreet.jpg";
import stalkthestock from "../assets/events/StalkTheStock.jpg";
import behindthestump from "../assets/events/behindthestumps.jpg";
import enigma from "../assets/events/enigma.jpg";
//import bit from "../assets/events/adquest.jpg";
import dosa from "../assets/DOSA.jpg";

const k23TeamImageModules = import.meta.glob(
  "../assets/Teamfc/K23/optimized/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true, query: "?url", import: "default" },
);
const k24TeamImageModules = import.meta.glob(
  "../assets/Teamfc/K24/optimized/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true, query: "?url", import: "default" },
);

const getTeamImagesByFilename = (imageModules) =>
  Object.fromEntries(
    Object.entries(imageModules).map(([path, imageUrl]) => [
      path.split("/").pop(),
      imageUrl,
    ]),
  );

export const K23_TEAM_IMAGES = getTeamImagesByFilename(k23TeamImageModules);
export const K24_TEAM_IMAGES = getTeamImagesByFilename(k24TeamImageModules);

const makeMember = (name, position, cohort, filename, links = {}) => ({
  name,
  position,
  image: (cohort === 'K23' ? K23_TEAM_IMAGES : K24_TEAM_IMAGES)[filename],
  ...links,
});

export const teamData = [
  {
    title: 'Executive Team',
    members: [
      makeMember('Piyush Pratap Singh', 'President', 'K23', 'Piyush.png', { linkedin: 'https://www.linkedin.com/in/pps-bitmesra-k23/overlay/background-image/', instagram: 'https://www.instagram.com/piyush.p.s/' }),
      makeMember('Pushkar Kumar', 'Joint President', 'K23', 'pushkar kumar.png', { linkedin: 'https://www.linkedin.com/in/pushkar-kumar-66309822a/', instagram: 'https://www.instagram.com/pushkar_k172/' }),
      makeMember('Yash Paliwal', 'Joint President', 'K23', 'Yash paliwal.png', { instagram: 'https://www.instagram.com/yashhhh___1105/' }),
      makeMember('Priyanka Singh', 'Vice President', 'K23', 'Priyanka_singh.png', { linkedin: 'https://www.linkedin.com/in/priyanka-singh-29b452295/', instagram: 'https://www.instagram.com/_singhpriyanka12/' }),
      makeMember('Samyak Jain', 'Vice President', 'K23', 'samyak jain.png', { instagram: 'https://www.instagram.com/__samyakjain.__/', linkedin: 'https://www.linkedin.com/in/samyak-jain-6266992504-/' }),
      makeMember('Pratik Singh', 'Vice President', 'K23', 'pratik singh .png', { linkedin: 'https://www.linkedin.com/in/pratik-singh-bb3859316/', instagram: 'https://www.instagram.com/_pratik_singh_31/' }),
      makeMember('Abhinav Pandey', 'General Secretary', 'K24', 'abhinav pandey.png', { linkedin: 'https://www.linkedin.com/in/abhinav-pandey-93b4012b9/', instagram: 'https://www.instagram.com/autistic.abhi05?fqnt=OG93anphMWh5MmRv' }),
      makeMember('Sarthak Gaware', 'General Secretary', 'K24', 'sarthak gaware.png', { linkedin: 'https://www.linkedin.com/in/sarthak-gaware-76385927b/', instagram: 'https://www.instagram.com/sarthak_gaware2006?hvrq=MXVlMmthNDVkcW8xdA==' }),
      makeMember('Adwit Aum', 'Treasurer', 'K24', 'adwit aum.jpg', { linkedin: 'https://www.linkedin.com/in/adwitaum/', instagram: 'https://www.instagram.com/adwitaum?dmpr=NGhvOTNkNHpxb2N2' }),
      makeMember('Rishit Kulshrestha', 'Joint Treasurer', 'K24', 'risht kulshresta .jpg', { linkedin: 'https://www.linkedin.com/in/rishitk/' }),
      makeMember('Avni Kalawatia', 'Joint Treasurer', 'K24', 'avni pic.png', { linkedin: 'https://www.linkedin.com/in/avni-kalawatia-310800316/', instagram: 'https://www.instagram.com/avnikalawatia?evlk=MWo3YTFlcHg0c3g4bg==' }),
      makeMember('Aditi Sinha', 'Operations Director', 'K24', 'aditi sinha.png'),
      makeMember('Gurkirat Singh', 'Trading & Investment Director', 'K24', 'gurkirat singh.PNG', { linkedin: 'https://www.linkedin.com/in/gurkirat-singh-b3a065267/', instagram: 'https://www.instagram.com/gurkirat_singh_79799?dmpr=djBjNjlmODNmMzYy' }),
      makeMember('Uditanshu Kumar', 'Logistics Director', 'K24', 'uditanshu kumar.png', { linkedin: 'https://www.linkedin.com/in/uditanshu-kumar-2b091227a/', instagram: 'https://www.instagram.com/uditanshu03?bqrl=MXd5NzljbzR5NTFkZQ==' }),
      makeMember('Sumit Rathode', 'Sponsership Director', 'K24', 'SUMIT_IMAGE-removebg-preview.png', { linkedin: 'https://www.linkedin.com/in/sumit-rathore-ab1183305/', instagram: 'https://www.instagram.com/sumit_rathore0808?jplx=MXZ3ZmduZnRmZm91eQ==' }),
      makeMember('Akshit', 'Executive Member', 'K24', 'akshit.png', { linkedin: 'https://www.linkedin.com/in/akshit-punia-00152b33b/', instagram: 'https://www.instagram.com/_akshit09_?gwpx=MWJnd3N2ajlpd3h3cw==' }),
      makeMember('Pranav Priyadarshi', 'Executive Member', 'K24', 'pranav.jpg', { linkedin: 'https://www.linkedin.com/in/pranav0997/' }),
      makeMember('Anshu Kumar Tiwari', 'Executive Member', 'K24', 'anshu kumar tiwari.jpg'),
    ],
  },
  {
    title: 'Web Team',
    members: [
      makeMember('Shubh Raj', 'Web Head', 'K23', 'Shubh.png', { linkedin: 'https://www.linkedin.com/in/shubhraj62/', instagram: 'https://www.instagram.com/shubh.raj62?lqvp=djJ4b3QxaGQ0Y3py' }),
      makeMember('Ved Sharama', 'Web/ML Lead', 'K24', 'Ved.jpg', { linkedin: 'https://www.linkedin.com/in/ved-sharma-a98a4832b/' }),
      makeMember('Arjun Kumar', 'Web/ML Lead', 'K24', 'Arjun.png', { linkedin: 'https://www.linkedin.com/in/arjun-kumar-39609133b/', instagram: 'https://www.instagram.com/arjunaditya6800?avpt=YzdwdWdta2M2dXM1' }),
    ],
  },
  {
    title: 'Content Team',
    members: [
      makeMember('Shrishti Mishra', 'Content Head', 'K23', 'shrishti mishra.jpg', { instagram: 'https://www.instagram.com/shrishti__3304/', linkedin: 'https://www.linkedin.com/in/shrishti-mishra-05454b31a/' }),
    ],
  },
  {
    title: 'Outreach Team',
    members: [
      makeMember('Sudhanshu Kumar', 'Event Head', 'K23', 'sudhanshu kumar.png', { linkedin: 'https://www.linkedin.com/in/sudhanshu-kumar-a3ba18281/', instagram: 'https://www.instagram.com/k_sudhanshu04/' }),
      makeMember('Ayushmaan Sinha', 'Outreach Lead', 'K24', 'ayushnaan sinha.jpg', { linkedin: 'https://www.linkedin.com/in/ayushman-sinha-331b60299/', instagram: 'https://www.instagram.com/ayushmansinha2.42?jplx=MTcyMHN2eWczcDk4aA==' }),
      makeMember('Vedant Pasari', 'Outreach Lead', 'K24', 'vedant-pasari-portrait.jpg', { linkedin: 'https://www.linkedin.com/in/vedant-pasari-505113318/', instagram: 'https://www.instagram.com/vedant.pasari?gwpx=Z21lbTJpcGRwMDcw' }),
    ],
  },
  {
    title: 'Sponsorship & Liasioning Team',
    members: [
      makeMember('Sudhanshu Kumar', 'Event Head', 'K23', 'sudhanshu kumar.png', { linkedin: 'https://www.linkedin.com/in/sudhanshu-kumar-a3ba18281/', instagram: 'https://www.instagram.com/k_sudhanshu04/' }),
    ],
  },
  {
    title: 'Design Team',
    members: [
      makeMember('Himanshu Kumar', 'Design Head', 'K23', 'himanshu kumar.jpg', { instagram: 'https://www.instagram.com/btw_himanshu7?knvt=MXR3cmtwbHhuNzBvYQ==' }),
      makeMember('Kanak Arya', 'Design Lead', 'K24', 'Kanak.png', { linkedin: 'https://www.linkedin.com/in/kanakarya14/', instagram: 'https://www.instagram.com/kanakarya_14?knvt=YzNpazMzcmR2bG44' }),
    ],
  },
  {
    title: 'Resource & Publicity Team',
    members: [
      makeMember('Tashi Nayak', 'Social Media Head', 'K23', 'Tashi Nayak .png', { instagram: 'https://www.instagram.com/tashi_nayak/', linkedin: 'https://www.linkedin.com/in/tashi-900227301/' }),
    ],
  },
  {
    title: 'Events Team',
    members: [
      makeMember('Shruti Kumari', 'Event Head', 'K23', 'Shruti.png', { linkedin: 'https://www.linkedin.com/in/shruti-kumari-627198298/', instagram: 'https://www.instagram.com/oddly_typical/' }),
      makeMember('Pranab Kumar', 'Event Lead', 'K24', 'pranab kumar.png', { instagram: 'https://www.instagram.com/_anshika__89?lqvp=NHIyNm56czJuaDk2' }),
      makeMember('Anshika Gandhi', 'Event Lead', 'K24', 'anshikagandhi.png', { linkedin: 'https://www.linkedin.com/in/anshika-gandhi-439a9a270/', instagram: 'https://www.instagram.com/_anshika__89?lqvp=NHIyNm56czJuaDk2' }),
    ],
  },
  {
    title: 'Social Media Team',
    members: [
      makeMember('Rishu Kumar', 'Event Lead', 'K24', 'rishu kumar.jpg', { linkedin: 'https://www.linkedin.com/in/rishu-kumar-ai/', instagram: 'https://www.instagram.com/rishukragg?cnvx=M3MzOTBxbHM5ZDg2' }),
    ],
  },
];

export const TESTIMONIALS = {
  items: [
    {
      text: '"Finance Club- BIT Mesra" is a new student body society started in April 2021 for UG and PG students. Its objective is to acquaint students with economic and financial concepts and give them tools to manage their finances effectively.',
      imageSrc: dosa,
      name: 'Dr. Bhaskar Karn',
      username: 'Founder',
    },
    {
      text: 'Basking in the privilege and fulfilling the responsibility of the Vice President of one of the fastest-growing clubs at BIT Mesra has been an enjoyable journey. We have grown from a handful of finance aficionados to a talented team of students.',
      imageSrc: K23_TEAM_IMAGES['Priyanka_singh.png'],
      name: 'Priyanka Singh',
      username: 'Vice President',
    },
    {
      text: 'If you are a finance enthusiast, this place is the best way to meet like-minded people. The organization is a mix of fun, knowledge, and finance, with events and webinars that are a great source of information.',
      imageSrc: K23_TEAM_IMAGES['samyak jain.png'],
      name: 'Samyak Jain',
      username: 'Vice President',
    },
    {
      text: 'As Vice President, I had the privilege of leading a high-performing team at BIT Mesra. Through strategic planning and execution of events, we exceeded our goals and built a culture of collaboration, innovation, and teamwork.',
      imageSrc: K23_TEAM_IMAGES['pratik singh .png'],
      name: 'Pratik Singh',
      username: 'Vice President',
    },
    {
      text: 'The Finance Club has provided invaluable experience in team management, strategic planning, and networking with industry professionals, opening up numerous career opportunities.',
      imageSrc: K23_TEAM_IMAGES['Yash paliwal.png'],
      name: 'Yash Paliwal',
      username: 'Joint President',
    },
    {
      text: 'The Finance Club has provided invaluable experience in team management, strategic planning, and networking with industry professionals, opening up numerous career opportunities.',
      imageSrc: K23_TEAM_IMAGES['pushkar kumar.png'],
      name: 'Pushkar Kumar',
      username: 'Joint President',
    },
    {
      text: 'As President of the Finance Club, it was an honor to manage a team of over 100 members. The solidarity between members is something we are proud of, and the club helps students build strong finance knowledge.',
      imageSrc: K23_TEAM_IMAGES['Piyush.png'],
      name: 'Piyush Pratap Singh',
      username: 'President',
    },
  ],
};
export const LINKS = [
  { id: "/", name: "Home" },
  { id: "/#about", name: "About" },
  { id: "/#services", name: "Services" },
  { id: "/#objectives", name: "Objectives" },
  { id: "/events", name: "Events" },
  { id: "/publications", name: "Publication" },
  { id: "/#testimonials", name: "Testimonials" },
  { id: "/team", name: "Team" },
  { id: "/#contact", name: "Contact" },
];

export const ABOUT_US = {
  title: "About Us",
  sections: [
    {
      // imgSrc: bit,
      text: "The Finance Club started as a small student design firm in downtown Michigan, aiming to help fellow students to make do with the raw talent that they acquired. It soon became apparent that we needed to expand our services to accommodate our growing client base, and so here we've been ever since.",
    },
    {
      text: "Currently, we offer brand audits, creative strategy, and architecture services to help our customers find their human nature in simplicity and comfort as possible. We are just collectors of good people and good ideas, and we're excited to share them with anyone.",
    },
  ],
};

export const EVENTS = [
  {
    id: 1,
    title: "Stalk The Stock",
    description: "A celebration of innovation and creativity in tech.",
    imgSrc: stalkthestock,
  },
  {
    id: 2,
    title: "Behind The Stump",
    description: "A celebration of innovation and creativity in tech.",
    imgSrc: behindthestump,
  },
  {
    id: 3,
    title: "Finstreet",
    description:
      "Are you the guy who thinks that your analytical thinking can create a change in the business empire? Hedgeit brings you the perfect chance to invest in and enhance your knowledge in the world of business. .",
    imgSrc: finstreet,
  },
  {
    id: 4,
    title: "Enigma",
    description:
      "An intelligent investor is a realist who sells to the optimist and buys from pessimist - Benjamin Graham Are you among those who have the talent to invest your money in a way that earns you profits? Are you the one who understands the hacks of the investment world? If yes, then we at BIT Mesra have come up with an event ENIGMA as a part of our annual tech fest Pantheon'24.",
    imgSrc: enigma,
  },
];

export const CONTACT_DATA = {
  address: "Birla Institue of Technology, Mesra, Ranchi, Jharkhand, India",
  phone: [
    {
      name: "Piyush Pratap Singh",
      designation: "President",
      number: "+918120945887",
    },
    {
      name: "Pushkar Kumar",
      designation: "Joint President",
      number: "+918824610341",
    },
    {
      name: "Yash Paliwal",
      designation: "Joint President",
      number: "+917390039996",
    },
  ],

  email: "financeclub@bitmesra.ac.in",
  formFields: [
    { type: "text", name: "Name", placeholder: "Your Name" },
    { type: "email", name: "Email", placeholder: "Your Email" },
    { type: "text", name: "subject", placeholder: "Your Subject" },
    { type: "textarea", name: "message", placeholder: "Your Message", rows: 5 },
  ],
  socialLinks: [
    { link: "https://facebook.com", icon: "<FaFacebook />" },
    { link: "https://twitter.com", icon: "<FaTwitter />" },
    { link: "https://instagram.com", icon: "<FaInstagram />" },
  ],
};
