import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, Prisma } from "../lib/generated/prisma/client.js";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

function daysFromNow(days: number): Date {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() + days);
  return d;
}

const universities: Array<{
  name: string;
  country: string;
  city: string;
  website: string;
  rank: number;
  departments: Array<{
    name: string;
    field: string;
    professors: Array<{ name: string; email: string; interests: string }>;
    opportunities: Array<{
      title: string;
      level: "mphil" | "ms" | "phd" | "postdoc";
      summary: string;
      eligibility: string;
      requirements: string;
      positions: string;
      funding: string;
      stipend: [number, string] | null;
      deadlineDays: number | null;
    }>;
  }>;
}> = [
  {
    name: "Massachusetts Institute of Technology",
    country: "United States",
    city: "Cambridge, MA",
    website: "https://web.mit.edu",
    rank: 1,
    departments: [
      {
        name: "Department of Electrical Engineering and Computer Science",
        field: "Computer Science",
        professors: [
          {
            name: "Prof. Regina Barzilay",
            email: "regina@csail.mit.edu",
            interests: "Natural language processing, machine learning for drug discovery",
          },
          {
            name: "Prof. Daniela Rus",
            email: "rus@csail.mit.edu",
            interests: "Robotics, autonomous systems, artificial intelligence",
          },
        ],
        opportunities: [
          {
            title: "PhD Research Assistantship in Machine Learning for Healthcare",
            level: "phd",
            summary:
              "Fully funded PhD position developing machine-learning models for clinical decision support in partnership with major Boston hospitals.",
            eligibility:
              "Master's degree in computer science, electrical engineering, or a related field. Strong mathematical background required.",
            requirements:
              "Transcripts, three recommendation letters, statement of purpose, GRE optional, TOEFL/IELTS for international applicants.",
            positions: "4 positions per year",
            funding: "Full tuition coverage plus 12-month stipend and health insurance",
            stipend: [48000, "USD"],
            deadlineDays: 45,
          },
          {
            title: "Post-Doctoral Fellowship in Autonomous Systems",
            level: "postdoc",
            summary:
              "Two-year fellowship working on perception and planning for autonomous vehicles within the Laboratory for Information and Decision Systems.",
            eligibility:
              "PhD in robotics, computer science, or aerospace completed within the last three years.",
            requirements:
              "CV, research statement, two letters of recommendation, representative publications.",
            positions: "2 positions",
            funding: "Competitive salary with relocation allowance and research budget",
            stipend: [75000, "USD"],
            deadlineDays: 12,
          },
        ],
      },
      {
        name: "Department of Mechanical Engineering",
        field: "Mechanical Engineering",
        professors: [
          {
            name: "Prof. Kripa Varanasi",
            email: "varanasi@mit.edu",
            interests: "Interfacial fluid mechanics, thermal management, sustainable manufacturing",
          },
        ],
        opportunities: [
          {
            title: "MS Program in Manufacturing and Sustainability",
            level: "ms",
            summary:
              "Coursework-heavy master's degree with an industry capstone focused on decarbonising manufacturing processes.",
            eligibility:
              "Bachelor's degree in engineering or physical sciences with strong quantitative preparation.",
            requirements:
              "Transcripts, two recommendations, resume, statement of objectives.",
            positions: "15 positions per year",
            funding: "Partial tuition scholarships available on a competitive basis",
            stipend: null,
            deadlineDays: 90,
          },
        ],
      },
    ],
  },
  {
    name: "University of Cambridge",
    country: "United Kingdom",
    city: "Cambridge",
    website: "https://www.cam.ac.uk",
    rank: 5,
    departments: [
      {
        name: "Department of Computer Science and Technology",
        field: "Computer Science",
        professors: [
          {
            name: "Prof. Cecilia Mascolo",
            email: "cm427@cl.cam.ac.uk",
            interests: "Mobile systems, machine learning for health sensing",
          },
          {
            name: "Dr. Alastair Beresford",
            email: "alastair.beresford@cl.cam.ac.uk",
            interests: "Security and privacy of networked systems",
          },
        ],
        opportunities: [
          {
            title: "PhD Studentship in Machine Learning for Health Sensing",
            level: "phd",
            summary:
              "Four-year funded studentship exploring on-device machine learning for passive health monitoring using smartphone and wearable data.",
            eligibility:
              "First-class or high upper-second undergraduate degree in computer science or related discipline; master's preferred.",
            requirements:
              "Online application form, research proposal, transcripts, two academic references, English proficiency evidence.",
            positions: "3 studentships",
            funding: "Full fees plus annual maintenance grant",
            stipend: [22000, "GBP"],
            deadlineDays: 6,
          },
          {
            title: "M.Phil in Advanced Computer Science",
            level: "mphil",
            summary:
              "Nine-month taught research master's with a substantial dissertation project supervised by department faculty.",
            eligibility:
              "UK 2:1 undergraduate degree or international equivalent in computer science, mathematics, or engineering.",
            requirements:
              "Transcripts, references, personal statement, English language test for non-native speakers.",
            positions: "40 places",
            funding: "A limited number of partial fee bursaries",
            stipend: null,
            deadlineDays: 30,
          },
        ],
      },
      {
        name: "Department of Engineering",
        field: "Civil Engineering",
        professors: [
          {
            name: "Prof. Keith Seffen",
            email: "kas14@cam.ac.uk",
            interests: "Structural mechanics, deployable structures, morphing aerostructures",
          },
        ],
        opportunities: [
          {
            title: "PhD in Sustainable Civil Infrastructure",
            level: "phd",
            summary:
              "Research on low-carbon materials and structural health monitoring for resilient infrastructure networks.",
            eligibility:
              "Master's in civil or structural engineering; strong background in mechanics and materials.",
            requirements:
              "Research proposal, transcripts, references, interview with prospective supervisor.",
            positions: "5 positions",
            funding: "Departmental studentships covering fees and maintenance",
            stipend: [21000, "GBP"],
            deadlineDays: 60,
          },
        ],
      },
    ],
  },
  {
    name: "ETH Zurich",
    country: "Switzerland",
    city: "Zurich",
    website: "https://ethz.ch",
    rank: 7,
    departments: [
      {
        name: "Department of Computer Science",
        field: "Computer Science",
        professors: [
          {
            name: "Prof. Thomas Hofmann",
            email: "thofmann@inf.ethz.ch",
            interests: "Machine learning, data science, deep neural networks",
          },
        ],
        opportunities: [
          {
            title: "PhD Position in Data Science and Machine Learning",
            level: "phd",
            summary:
              "Doctoral research on scalable statistical learning methods with applications in finance and the natural sciences.",
            eligibility:
              "MSc in computer science, mathematics, or physics with excellent grades.",
            requirements:
              "CV, transcripts, two references, statement of purpose submitted through the online portal.",
            positions: "6 positions",
            funding: "Standard ETH doctoral salary under TV-L scale",
            stipend: [62000, "CHF"],
            deadlineDays: 21,
          },
          {
            title: "MSc in Computer Science",
            level: "ms",
            summary:
              "Two-year master's programme with specialisations in machine intelligence, visual computing, and systems.",
            eligibility:
              "BSc in computer science or equivalent; admission is highly competitive.",
            requirements:
              "Transcripts, CV, motivation letter, two references, GRE recommended.",
            positions: "60 places",
            funding: "Some Excellence Scholarships covering full study costs",
            stipend: [12000, "CHF"],
            deadlineDays: 75,
          },
        ],
      },
    ],
  },
  {
    name: "National University of Singapore",
    country: "Singapore",
    city: "Singapore",
    website: "https://www.nus.edu.sg",
    rank: 8,
    departments: [
      {
        name: "School of Computing",
        field: "Computer Science",
        professors: [
          {
            name: "Prof. Beng Chin Ooi",
            email: "ooibc@comp.nus.edu.sg",
            interests: "Database systems, large-scale analytics, AI systems",
          },
        ],
        opportunities: [
          {
            title: "PhD Scholarship in Artificial Intelligence Systems",
            level: "phd",
            summary:
              "Four-year PhD scholarship including an attachment with industry partners working on large-scale AI infrastructure.",
            eligibility:
              "Bachelor's or master's degree in computing with first-class honours or equivalent.",
            requirements:
              "Online application, transcripts, three referees, research statement, GRE required for some applicants.",
            positions: "10 scholarships",
            funding: "Full tuition plus enhanced monthly stipend",
            stipend: [36000, "SGD"],
            deadlineDays: 15,
          },
        ],
      },
      {
        name: "Department of Biological Sciences",
        field: "Biotechnology",
        professors: [
          {
            name: "Prof. Yunn-Hwen Gan",
            email: "dbsgyh@nus.edu.sg",
            interests: "Microbial pathogenesis, host-pathogen interactions",
          },
        ],
        opportunities: [
          {
            title: "Research MSc in Molecular Microbiology",
            level: "ms",
            summary:
              "Research master's studying bacterial virulence mechanisms with full laboratory training.",
            eligibility:
              "Bachelor's degree in life sciences with relevant laboratory experience.",
            requirements:
              "Application form, transcripts, two references, interview.",
            positions: "4 positions",
            funding: "Research scholarship with tuition and stipend",
            stipend: [24000, "SGD"],
            deadlineDays: 120,
          },
        ],
      },
    ],
  },
  {
    name: "Quaid-i-Azam University",
    country: "Pakistan",
    city: "Islamabad",
    website: "https://www.qau.edu.pk",
    rank: 315,
    departments: [
      {
        name: "Department of Computer Sciences",
        field: "Computer Science",
        professors: [
          {
            name: "Dr. M. Shahid Qureshi",
            email: "shahid@qau.edu.pk",
            interests: "Information security, cryptography, network protocol verification",
          },
          {
            name: "Dr. Faisal Bukhari",
            email: "fbukhari@qau.edu.pk",
            interests: "Computer vision, remote sensing, agricultural AI",
          },
        ],
        opportunities: [
          {
            title: "MS Programme in Computer Science (HEC Funded)",
            level: "ms",
            summary:
              "Two-year MS programme with HEC-indigenous scholarships for high-merit applicants in computer science.",
            eligibility:
              "Four-year BS in computer science with at least 3.0 CGPA or first division; GAT-General required.",
            requirements:
              "University admission form, transcripts, CNIC copy, GAT-General result, two references.",
            positions: "25 places",
            funding: "HEC scholarship covering tuition and monthly stipend",
            stipend: [12000, "PKR"],
            deadlineDays: 25,
          },
          {
            title: "PhD Fellowship in Information Security",
            level: "phd",
            summary:
              "Doctoral fellowship researching lightweight cryptography and formal verification of security protocols.",
            eligibility:
              "MS/M.Phil in computer science with publications preferred; GAT-Subject or university test required.",
            requirements:
              "Admission form, transcripts, research synopsis, two references, interview.",
            positions: "5 fellowships",
            funding: "HEC Indigenous PhD fellowship with tuition waiver and stipend",
            stipend: [35000, "PKR"],
            deadlineDays: 8,
          },
        ],
      },
      {
        name: "Department of Electronics",
        field: "Electrical Engineering",
        professors: [
          {
            name: "Dr. Ahsan Raza",
            email: "ahsan@qau.edu.pk",
            interests: "Embedded systems, low-power VLSI design",
          },
        ],
        opportunities: [
          {
            title: "M.Phil Electronics with Research Assistantship",
            level: "mphil",
            summary:
              "M.Phil programme with teaching and research assistantships in the embedded systems laboratory.",
            eligibility:
              "MSc or BS electronics with first division; university entry test.",
            requirements:
              "Form, transcripts, degree certificates, test/interview clearance.",
            positions: "8 positions",
            funding: "Assistantship with tuition waiver and stipend",
            stipend: [18000, "PKR"],
            deadlineDays: 40,
          },
        ],
      },
    ],
  },
  {
    name: "University of Melbourne",
    country: "Australia",
    city: "Melbourne",
    website: "https://www.unimelb.edu.au",
    rank: 13,
    departments: [
      {
        name: "School of Computing and Information Systems",
        field: "Data Science",
        professors: [
          {
            name: "Prof. Ramesh Sankaranarayana",
            email: "ramesh.s@unimelb.edu.au",
            interests: "Information retrieval, search engines, text analytics",
          },
        ],
        opportunities: [
          {
            title: "Graduate Research Scholarship in Natural Language Processing",
            level: "phd",
            summary:
              "Australian Government Research Training Program scholarship for PhD study in language technologies.",
            eligibility:
              "Bachelor's degree with honours or master's in a relevant field with substantial research component.",
            requirements:
              "Research proposal, transcripts, two referees, evidence of research output.",
            positions: "6 scholarships",
            funding: "Full fee offset plus living allowance",
            stipend: [32000, "AUD"],
            deadlineDays: 55,
          },
        ],
      },
      {
        name: "Department of Chemical Engineering",
        field: "Chemical Engineering",
        professors: [
          {
            name: "Prof. Sandra Kentish",
            email: "sandra.kentish@unimelb.edu.au",
            interests: "Membrane separations, carbon capture, water treatment",
          },
        ],
        opportunities: [
          {
            title: "MPhil in Chemical Engineering",
            level: "mphil",
            summary:
              "One-year research master's with projects across separation science and sustainable process design.",
            eligibility:
              "Bachelor's degree in chemical engineering with honours standard performance.",
            requirements:
              "Online application, transcripts, referee reports, supervisor endorsement.",
            positions: "6 places",
            funding: "RTG stipend available for top candidates",
            stipend: [30000, "AUD"],
            deadlineDays: 150,
          },
        ],
      },
    ],
  },
  {
    name: "Technical University of Munich",
    country: "Germany",
    city: "Munich",
    website: "https://www.tum.de",
    rank: 28,
    departments: [
      {
        name: "Department of Informatics",
        field: "Robotics",
        professors: [
          {
            name: "Prof. Matthias Althoff",
            email: "althoff@tum.de",
            interests: "Cyber-physical systems, formal verification, motion planning",
          },
        ],
        opportunities: [
          {
            title: "PhD Position in Safe Autonomous Mobility",
            level: "phd",
            summary:
              "Doctoral position on safety assurance methods for autonomous driving, in collaboration with Bavarian industry partners.",
            eligibility:
              "Master's in informatics, electrical engineering, or mechanical engineering; strong systems background.",
            requirements:
              "CV, transcripts, two references, cover letter describing research fit.",
            positions: "3 positions",
            funding: "Full-time employment contract (TV-L E13, 65-100%)",
            stipend: [45000, "EUR"],
            deadlineDays: 35,
          },
          {
            title: "MSc in Robotics, Cognition, Intelligence",
            level: "ms",
            summary:
              "Interdisciplinary master's combining informatics, electrical engineering, and mechanical engineering for robotics.",
            eligibility:
              "Bachelor's in a related field; aptitude assessment procedure applies.",
            requirements:
              "Application through TUMonline, transcripts, CV, essay, English proof.",
            positions: "50 places",
            funding: "Industry scholarships and assistantships available",
            stipend: null,
            deadlineDays: 100,
          },
        ],
      },
    ],
  },
  {
    name: "University of Toronto",
    country: "Canada",
    city: "Toronto",
    website: "https://www.utoronto.ca",
    rank: 21,
    departments: [
      {
        name: "Department of Computer Science",
        field: "Artificial Intelligence",
        professors: [
          {
            name: "Prof. Jimmy Ba",
            email: "jba@cs.toronto.edu",
            interests: "Deep learning optimisation, efficient training of neural networks",
          },
        ],
        opportunities: [
          {
            title: "PhD in Machine Learning (Vector Institute Affiliated)",
            level: "phd",
            summary:
              "Funded doctoral study in deep learning with the possibility of affiliation to the Vector Institute in Toronto.",
            eligibility:
              "Bachelor's or master's degree in computer science or a cognate discipline with research experience.",
            requirements:
              "Application via online portal, transcripts, three references, statement of interest.",
            positions: "8 positions",
            funding: "Base funding package covering fees and stipend",
            stipend: [40000, "CAD"],
            deadlineDays: 18,
          },
          {
            title: "MSc Applied Computing",
            level: "ms",
            summary:
              "Professional master's with applied research internships across eight concentration areas.",
            eligibility:
              "Bachelor's degree in computer science or related field with B+ average or better.",
            requirements:
              "Transcripts, resume, two references, video statement.",
            positions: "120 places",
            funding: "Entrance scholarships on merit",
            stipend: null,
            deadlineDays: 70,
          },
        ],
      },
    ],
  },
  {
    name: "Delft University of Technology",
    country: "Netherlands",
    city: "Delft",
    website: "https://www.tudelft.nl",
    rank: 47,
    departments: [
      {
        name: "Faculty of Electrical Engineering, Mathematics and Computer Science",
        field: "Computer Science",
        professors: [
          {
            name: "Prof. Geert-Jan Houben",
            email: "g.j.p.m.houben@tudelft.nl",
            interests: "Web information systems, data engineering, human-centred AI",
          },
        ],
        opportunities: [
          {
            title: "PhD Position in Responsible Data Engineering",
            level: "phd",
            summary:
              "Four-year PhD position on privacy-preserving data pipelines for societal applications.",
            eligibility:
              "MSc in computer science or equivalent; excellent programming skills.",
            requirements:
              "CV, motivation letter, transcripts, contact details of two referees.",
            positions: "2 positions",
            funding: "Employment contract with full benefits",
            stipend: [32000, "EUR"],
            deadlineDays: 28,
          },
          {
            title: "MSc Computer Science",
            level: "ms",
            summary:
              "Two-year master's with tracks in artificial intelligence technology, software technology, and data science.",
            eligibility:
              "BSc in computer science from a recognised university meeting the admission bar.",
            requirements:
              "Online application, transcripts, curriculum overview, motivation letter, English proof.",
            positions: "80 places",
            funding: "Justus & Louise van Effen Excellence Scholarships",
            stipend: [22000, "EUR"],
            deadlineDays: 65,
          },
        ],
      },
    ],
  },
  {
    name: "University of Oxford",
    country: "United Kingdom",
    city: "Oxford",
    website: "https://www.ox.ac.uk",
    rank: 3,
    departments: [
      {
        name: "Department of Computer Science",
        field: "Computer Science",
        professors: [
          {
            name: "Prof. Michael Wooldridge",
            email: "mjw@cs.ox.ac.uk",
            interests: "Multi-agent systems, game theory, AI safety",
          },
        ],
        opportunities: [
          {
            title: "Fully Funded DPhil in AI and Multi-Agent Systems",
            level: "phd",
            summary:
              "Four-year DPhil studentship in the Artificial Intelligence and Multi-Agent Systems research group.",
            eligibility:
              "Master's in computer science or mathematics with distinction-level performance.",
            requirements:
              "Graduate application form, research proposal, three references, transcripts.",
            positions: "2 studentships",
            funding: "Full fees plus generous maintenance grant",
            stipend: [23000, "GBP"],
            deadlineDays: 5,
          },
          {
            title: "MSc in Computer Science",
            level: "ms",
            summary:
              "Taught master's with modules spanning formal verification, machine learning, and computational biology.",
            eligibility:
              "First-class or strong upper-second undergraduate degree in computer science or mathematics.",
            requirements:
              "Transcripts, three references, statement of purpose, English test.",
            positions: "30 places",
            funding: "Several departmental bursaries",
            stipend: null,
            deadlineDays: 50,
          },
        ],
      },
    ],
  },
  {
    name: "KAIST",
    country: "South Korea",
    city: "Daejeon",
    website: "https://www.kaist.ac.kr",
    rank: 53,
    departments: [
      {
        name: "School of Electrical Engineering",
        field: "Electrical Engineering",
        professors: [
          {
            name: "Prof. Minsoo Kim",
            email: "minsoo.kim@kaist.ac.kr",
            interests: "Semiconductor devices, next-generation memory, power electronics",
          },
        ],
        opportunities: [
          {
            title: "Graduate Scholarship for Semiconductor Research",
            level: "phd",
            summary:
              "KAIST scholarship programme supporting PhD research in semiconductor process and device engineering.",
            eligibility:
              "MS in electrical engineering or related field; TOPIK not required for English track.",
            requirements:
              "Online application, transcripts, two recommendations, study plan.",
            positions: "6 scholarships",
            funding: "Full tuition plus monthly stipend and dormitory",
            stipend: [28000, "KRW"],
            deadlineDays: 33,
          },
        ],
      },
    ],
  },
];

async function main() {
  const bcrypt = await import("bcryptjs");
  const demoEmail = "demo@scholarpath.app";
  const existingDemo = await prisma.user.findUnique({ where: { email: demoEmail } });
  if (!existingDemo) {
    await prisma.user.create({
      data: {
        email: demoEmail,
        passwordHash: await bcrypt.hash("demo1234", 12),
        profile: { create: { fullName: "Demo Student", country: "Pakistan" } },
      },
    });
    console.log("Created demo user demo@scholarpath.app / demo1234");
  }

  const existing = await prisma.opportunity.count();
  if (existing > 0) {
    console.log(`Database already seeded (${existing} opportunities). Skipping.`);
    return;
  }

  for (const uni of universities) {
    const university = await prisma.university.create({
      data: {
        externalId: `uni-${uni.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        name: uni.name,
        country: uni.country,
        city: uni.city,
        website: uni.website,
        rankings: {
          create: { source: "QS World University Rankings", year: 2026, worldRank: uni.rank },
        },
      },
    });

    for (const dept of uni.departments) {
      const department = await prisma.department.create({
        data: {
          externalId: `dept-${uni.name}-${dept.field}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          universityId: university.id,
          name: dept.name,
          field: dept.field,
        },
      });

      for (const opp of dept.opportunities) {
        const prof = dept.professors.length
          ? dept.professors[Math.floor(Math.random() * dept.professors.length)]
          : null;
        let professorId: string | null = null;
        if (prof) {
          const existingProf = await prisma.professor.findUnique({
            where: { externalId: `prof-${prof.email}` },
          });
          if (existingProf) {
            professorId = existingProf.id;
          } else {
            const created = await prisma.professor.create({
              data: {
                externalId: `prof-${prof.email}`,
                departmentId: department.id,
                name: prof.name,
                email: prof.email,
                researchInterests: prof.interests,
              },
            });
            professorId = created.id;
          }
        }

        const text = [
          opp.title,
          opp.summary,
          opp.eligibility,
          dept.field,
          uni.name,
          uni.country,
          prof?.interests ?? "",
        ]
          .join(" ")
          .toLowerCase();

        await prisma.opportunity.create({
          data: {
            externalId: `opp-${uni.name}-${opp.title}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 120),
            departmentId: department.id,
            professorId,
            title: opp.title,
            level: opp.level,
            field: dept.field,
            summary: opp.summary,
            eligibility: opp.eligibility,
            requirements: opp.requirements,
            positions: opp.positions,
            fundingSummary: opp.funding,
            stipendAmount: opp.stipend
              ? new Prisma.Decimal(opp.stipend[0])
              : null,
            stipendCurrency: opp.stipend ? opp.stipend[1] : null,
            funded: Boolean(opp.stipend),
            deadline: opp.deadlineDays == null ? null : daysFromNow(opp.deadlineDays),
            lastVerifiedAt: new Date(),
            sourceUrl: uni.website,
            searchDocument: text,
          },
        });
      }
    }
  }

  const count = await prisma.opportunity.count();
  console.log(`Seeded ${count} opportunities across ${await prisma.university.count()} universities.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
