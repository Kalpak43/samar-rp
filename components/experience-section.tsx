import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function ExperienceSection() {
  const experiences = [
    {
      period: "Feb 2025 - Mar 2025",
      title: "Python Programming Intern",
      description:
        "Gained hands-on experience in core Python including OOP, functions, file handling. Developed Python scripts for data processing and automation. Applied Pandas and NumPy for structured data handling and analysis.",
      icon: "/images/agency.png",
    },
    {
      period: "Present",
      title: "Member of Cultural Cell",
      description:
        "Contributing to planning and organizing cultural events and college festivals. Developing teamwork, leadership, and communication skills through active participation and coordination.",
      icon: "/images/company.png",
    },
    {
      period: "Nov 2022 - Jun 2026",
      title: "B.E. - Artificial Intelligence and Machine Learning",
      description:
        "ISBM College of Engineering, Pune. CGPA: 7.8. Specializing in AI, Machine Learning, Deep Learning, and NLP with practical application development.",
      icon: "/images/busines.png",
    },
    {
      period: "Present",
      title: "Extracurricular Activities",
      description:
        "Lead roles in theatre, Captain of Inter-School Kabaddi Team. Member of College Cultural Cell. Passionate about sketching and creative arts. Strong focus on teamwork and leadership.",
      icon: "/images/startup.png",
    },
  ]

  return (
    <section className="bg-black py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div className="text-white pt-0 md:pt-12 md:sticky md:top-12 self-start">
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-6 md:mb-8 leading-[1.3]">
              Take a look at my <span className="bg-[#6366F1] text-white px-3 py-1 inline-block">experience & education</span>
            </h2>
            <p className="text-gray-400 mb-8 md:mb-10 leading-relaxed text-base md:text-lg">
              Strong background in AI/ML engineering with hands-on experience in building intelligent systems, deep learning models, and leading technical initiatives at developer communities.
            </p>
            <Button className="bg-white text-black hover:bg-gray-50 rounded-lg py-5 px-8 md:py-[22px] md:px-[62px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto sm:min-w-[240px]">
              <FileText className="w-5 h-5" />
              See full resume
            </Button>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-white border-4 border-black rounded-3xl min-h-[220px] md:min-h-[240px]">
                <div className="flex items-center justify-between mb-4 md:mb-6 pt-6 md:pt-8 px-6 md:px-8">
                  <div className="text-base md:text-[22px] leading-tight md:leading-[34px] font-bold text-[#0B0B0B]">
                    {exp.period}
                  </div>
                  <div className="rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Image
                      src={exp.icon || "/placeholder.svg"}
                      alt={exp.title}
                      width={48}
                      height={48}
                      className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 rounded-full"
                    />
                  </div>
                </div>

                <div className="border-t-[3px] border-black mb-4 md:mb-6"></div>

                <div className="px-6 md:px-8 pb-6 md:pb-8">
                  <h3 className="text-xl md:text-[28px] leading-tight md:leading-[40px] font-bold text-[#0B0B0B] mb-2 md:mb-3">
                    {exp.title}
                  </h3>
                  <p className="text-[#393939] text-base md:text-[20px] leading-relaxed md:leading-[32px]">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
