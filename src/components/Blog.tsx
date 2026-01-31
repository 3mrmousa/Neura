import { faAnglesDown } from "@fortawesome/free-solid-svg-icons";
import heroImage from "../assets/wmremove-transformed.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

import firstImg from "../assets/742b9300-161e-4ee9-aeda-524c2b0b238c_thumb.webp";
import secondImg from "../assets/abstract-cyber-security-with-padlock-blue-hud-interface-icon_36402-536.avif";
import thirdImg from "../assets/global-network-connection-with-digital-icons_1196944-3722.avif";
import fourthImg from "../assets/images (1).jpg";
import fifthImg from "../assets/innovation-finance-concept_670147-21907.avif";
import { faAnglesUp } from "@fortawesome/free-solid-svg-icons/faAnglesUp";

function Blog() {
  const [pageCount, setPageCount] = useState<number>(0);

  return (
    <>
      {pageCount === 0 && (
        <div
          className="main pt-35 md:pt-25 w-full min-h-screen bg-cover bg-center flex flex-col lg:flex-row justify-center items-center gap-10 px-4 md:px-16"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-center text-center px-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Welcome to the{" "}
              <span className="my-text-shadow text-cyan-300">Neura Blog</span>
            </h1>
            <p className="text-white text-lg md:text-2xl max-w-2xl">
              Stay updated with the latest news, insights, and stories from the
              world of AI and automation.
            </p>
            <div
              onClick={() => setPageCount((prev) => prev + 1)}
              className="mb-20 lg:mb-0 hidden lg:flex mt-10 border border-cyan-300 rounded-full p-2 animate-bounce justify-center items-center cursor-pointer"
            >
              <FontAwesomeIcon icon={faAnglesDown} className="text-4xl" />
            </div>
          </div>

          <div className="w-full mt-10 lg:w-1/2 blog-card h-120 max-w-100 lg:mb-0">
            <p className="px-3 py-2 my-shadow text-cyan-100 text-[10px] font-bold rounded-2xl bg-cyan-400/50">
              FEATURED BLOG
            </p>
            <h2 className="text-4xl text-white my-text-shadow ">
              The Death of the 9-to-5: How AI Workflow Agents Are Rewriting the
              Rules
            </h2>
            <p className="muted-text text-xs">
              The Death of the 9-to-5: How AI Workflow Agents Are Rewriting the
              Rules, Sneak agents, While agents road in the expect and
              information
            </p>
            <button className="btn-primary">Read Analysis</button>
          </div>
          <div
            onClick={() => setPageCount((prev) => prev + 1)}
            className="mb-20 lg:mb-0 lg:hidden flex mt-8 border border-cyan-300 rounded-full p-2 animate-bounce justify-center items-center cursor-pointer"
          >
            <FontAwesomeIcon icon={faAnglesDown} className="text-4xl" />
          </div>
        </div>
      )}

      {pageCount === 1 && (
        <div
          className="main lg:pb-10 pt-25 md:pt-35 w-full min-h-screen bg-cover bg-center flex flex-col  justify-center items-center gap-10 px-4 md:px-16"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div
            onClick={() => setPageCount((prev) => prev - 1)}
            className="mb-5 lg:mb-0 flex mt-8 border border-cyan-300 rounded-full p-2 animate-bounce justify-center items-center cursor-pointer"
          >
            <FontAwesomeIcon icon={faAnglesUp} className="text-4xl" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Masonry Content */}
            <div className="content lg:col-span-3 columns-1 md:columns-2 lg:columns-3 gap-6">
              <div className="blog-card break-inside-avoid mb-6">
                <img className="blog-image" src={firstImg} alt="" />
                <h2>AI Agents Are Replacing Manual Workflows</h2>
                <p className="muted-text text-xs">5–7 min read</p>
              </div>

              <div className="blog-card break-inside-avoid mb-6">
                <h2>
                  From Chaos to Clarity: How Intelligent Automation Is
                  Transforming Cybersecurity Operations as Enterprises Navigate
                  Escalating Threats, Fragmented Systems, Regulatory Pressure,
                  and High-Risk Digital Environments in an Era of Constant
                  Attacks, Rapid Digital Transformation, Growing Compliance
                  Demands, and Increasing Dependence on Complex, Interconnected
                  Infrastructure
                </h2>
                <p className="muted-text text-xs">6–8 min read</p>
              </div>

              <div className="blog-card break-inside-avoid mb-6">
                <img className="blog-image" src={thirdImg} alt="" />
                <h2>How AI Is Reshaping Global Networks</h2>
                <p className="muted-text text-xs">5–6 min read</p>
              </div>

              <div className="blog-card break-inside-avoid mb-6">
                <img className="blog-image" src={fourthImg} alt="" />
                <h2>The Future of Smart Dashboards</h2>
                <p className="muted-text text-xs">6–7 min read</p>
              </div>

              <div className="blog-card break-inside-avoid mb-6">
                <img className="blog-image" src={fifthImg} alt="" />
                <h2>AI Innovation Trends to Watch in 2025</h2>
                <p className="muted-text text-xs">7–8 min read</p>
              </div>

              <div className="blog-card break-inside-avoid mb-6">
                <img className="blog-image" src={secondImg} alt="" />
                <h2>Why Automation Is No Longer Optional</h2>
                <p className="muted-text text-xs">5–6 min read</p>
              </div>

              <div className="blog-card break-inside-avoid mb-6">
                <h2>
                  From Raw Data to Real Impact: How AI Workflow Agents Turn
                  Information Overload into Actionable Intelligence & Beyond
                  Dashboards and KPIs
                </h2>
                <p className="muted-text text-xs">6–8 min read</p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="sidebar mb-10 lg:col-span-1 sticky top-30 self-start shadow-2xl rounded-2xl p-4 bg-black/1 border border-white/10">
              <div className="blog-card p-4 mb-6">
                <h3 className="text-2xl font-bold mb-4">About Neura Blog</h3>
                <p className="muted-text text-sm">
                  The Neura Blog is your go-to source for the latest insights,
                  trends, and stories in AI and automation. Our mission is to
                  inform, inspire, and engage our readers with high-quality
                  content that explores the transformative power of AI-driven
                  technologies.
                </p>
                <a href="" className="text-cyan-200 cursor-pointer">
                  read more ...
                </a>
              </div>

              <div className="p-4 mb-4 flex gap-4 items-center cursor-pointer">
                <img src={secondImg} alt="" className="w-32 rounded-4xl" />
                <div>
                  <p className="muted-text text-sm">
                    How AI works with workflows
                  </p>
                  <a href="" className="text-cyan-200 cursor-pointer">
                    read more ...
                  </a>
                </div>
              </div>

              <div className="p-4 mb-4 flex gap-4 items-center cursor-pointer">
                <img src={thirdImg} alt="" className="w-32 rounded-4xl" />
                <div>
                  <p className="muted-text text-sm">
                    How AI devolves cybersecurity
                  </p>
                  <a href="" className="text-cyan-200 cursor-pointer">
                    read more ...
                  </a>
                </div>
              </div>

              <div className="p-4 mb-4 flex gap-4 items-center cursor-pointer">
                <img src={fourthImg} alt="" className="w-32 rounded-4xl" />
                <div>
                  <p className="muted-text text-sm">
                    How AI is changing global networks
                  </p>
                  <a href="" className="text-cyan-200 cursor-pointer">
                    read more ...
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Blog;
