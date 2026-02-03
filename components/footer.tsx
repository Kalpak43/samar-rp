import { Linkedin, Github, Mail, Phone } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-black text-white py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-20">
            {/* Left Section - About */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#2F81F7] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">SN</span>
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold">Samar Navghare</h2>
                    <p className="text-gray-400 text-sm">AI & ML Engineer</p>
                  </div>
                </div>
                <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-md">
                  Passionate about building intelligent systems, conducting cutting-edge research in MLOps, and contributing to the AI community through innovative solutions and publications.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/samar-navghare-59199a249/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#0A66C2] rounded-lg flex items-center justify-center hover:bg-[#095099] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="https://github.com/samsmr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#333333] rounded-lg flex items-center justify-center hover:bg-[#555555] transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Right Section - Contact & Info */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-6 text-white">Get In Touch</h3>
                <ul className="space-y-4">
                  <li>
                    <p className="text-gray-400 text-sm mb-1">Email</p>
                    <a href="mailto:samarnavghare1234@gmail.com" className="text-white hover:text-[#2F81F7] transition-colors font-medium break-all">
                      samarnavghare1234@gmail.com
                    </a>
                  </li>
                  <li>
                    <p className="text-gray-400 text-sm mb-1">Phone</p>
                    <a href="tel:+917972556093" className="text-white hover:text-[#2F81F7] transition-colors font-medium">
                      +91-7972556093
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-6 text-white">Location</h3>
                <ul className="space-y-4">
                  <li>
                    <p className="text-gray-400 text-sm mb-1">Based In</p>
                    <p className="text-white font-medium">Pune, India</p>
                  </li>
                  <li>
                    <p className="text-gray-400 text-sm mb-1">Available for</p>
                    <p className="text-white font-medium">Collaborations & Projects</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm text-center md:text-left">
                © 2025 Samar Navghare. All rights reserved.
              </p>
              <p className="text-gray-500 text-sm">
                Designed & built with React, Next.js, and Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
