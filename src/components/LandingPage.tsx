import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine } from "@fortawesome/free-solid-svg-icons/faChartLine";
import { faExclamation } from "@fortawesome/free-solid-svg-icons/faExclamation";
import { faChartPie } from "@fortawesome/free-solid-svg-icons/faChartPie";
import { faGrip } from "@fortawesome/free-solid-svg-icons/faGrip";
import { faShieldHalved } from "@fortawesome/free-solid-svg-icons/faShieldHalved";
import { faAtom } from "@fortawesome/free-solid-svg-icons/faAtom";

function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero flex flex-col items-center justify-center text-center min-h-screen px-6">
        {/* Content */}
        <div className="text-white space-y-6 max-w-2xl">
          <h1 className="text-5xl font-bold w-2/3 mx-auto">
            Run Your Team at the{" "}
            <span className="text-cyan-300 my-text-shadow">Speed of AI</span>
          </h1>
          <p className="text-lg muted-text">
            Manage projects, automate tasks, and supercharge productivity with
            AI-powered workflows.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <button className="btn-primary">Start Free Trial</button>
            <button className="btn-secondary">Watch Demo</button>
          </div>
        </div>
      </section>

      {/* Feature Sections */}
      <section id="features" className="features flex flex-col items-center justify-center mb-50">
        <h2 className="text-5xl text-center font-bold mb-8 max-w-80 md:max-w-full">
          Powerful Platform <br />
          <span
            className="text-cyan-300
          my-text-shadow"
          >
            Features
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-10">
          <div className="card-surface h-60">
            <FontAwesomeIcon
              icon={faChartLine}
              className="text-5xl text-cyan-400"
            />
            <h3 className="text-lg font-semibold">Real-Time Analytics</h3>
            <p className="text-sm muted-text">
              Track your data as it updates in real time. Monitor performance,
              user activity, and system metrics instantly without delays.
            </p>
          </div>

          <div className="card-surface h-60">
            <FontAwesomeIcon
              icon={faExclamation}
              className="text-5xl text-cyan-400"
            />
            <h3 className="text-lg font-semibold">Risk Monitoring</h3>
            <p className="text-sm muted-text">
              Identify potential risks early with smart alerts. Stay informed
              about anomalies and critical changes before they escalate.
            </p>
          </div>

          <div className="card-surface">
            <FontAwesomeIcon
              icon={faChartPie}
              className="text-5xl text-cyan-400"
            />
            <h3 className="text-lg font-semibold">Performance Insights</h3>
            <p className="text-sm muted-text">
              Analyze trends and key indicators with clear visuals. Make
              data-driven decisions backed by accurate metrics.
            </p>
          </div>

          <div className="card-surface h-60">
            <FontAwesomeIcon icon={faGrip} className="text-5xl text-cyan-400" />
            <h3 className="text-lg font-semibold">Customizable Dashboard</h3>
            <p className="text-sm muted-text">
              Tailor the dashboard to your needs. Rearrange cards, choose
              metrics, and focus only on what matters to you.
            </p>
          </div>

          <div className="card-surface h-60">
            <FontAwesomeIcon
              icon={faShieldHalved}
              className="text-5xl text-cyan-400"
            />
            <h3 className="text-lg font-semibold">Secure Data Management</h3>
            <p className="text-sm muted-text">
              Your data is protected with modern security standards, ensuring
              privacy, integrity, and controlled access.
            </p>
          </div>

          <div className="card-surface h-60">
            <FontAwesomeIcon icon={faAtom} className="text-5xl text-cyan-400" />
            <h3 className="text-lg font-semibold">Scalable System</h3>
            <p className="text-sm muted-text">
              Built to grow with your business. Handle increasing users and data
              smoothly without performance loss.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section flex flex-col items-center justify-center mb-50">
        <h2 className="text-5xl text-center font-bold mb-8">
          Choose <span className="text-cyan-300 my-text-shadow">Pricing</span>{" "}
          Plans
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10">
          <div className="card-surface min-h-100">
            <h4 className="text-3xl">Starter</h4>
            <p className="text-4xl">
              $10<span className="muted-text text-sm"> / month</span>
            </p>
            <ul>
              <li>✔️ AI Task Automation</li>
              <li>✔️ Real-Time Analytics</li>
              <li>✔️ Basic Risk Monitoring</li>
            </ul>
            <button className="btn-secondary w-full">CTA</button>
          </div>

          <div className="card-surface border-2 border-cyan-400 min-h-100 relative">
            <h4 className="text-3xl">Pro</h4>
            <p className="absolute my-shadow text-black text-[10px] p-2 font-bold top-2 right-2 rounded-2xl primary-gradient">
              MOST POPULAR
            </p>
            <p className="text-4xl">
              $20<span className="muted-text text-sm"> / month</span>
            </p>
            <ul>
              <li>✔️ Everything in Starter</li>
              <li>✔️ Advanced Analytics Dashboard</li>
              <li>✔️ Custom Alerts & Reports</li>
              <li>✔️ Priority Support</li>
            </ul>
            <button className="btn-primary w-full">CTA</button>
          </div>

          <div className="card-surface min-h-100">
            <h4 className="text-3xl">Enterprise</h4>
            <p className="text-4xl">
              $100<span className="muted-text text-sm"> / month</span>
            </p>
            <ul>
              <li>✔️ Everything in Pro</li>
              <li>✔️ Unlimited Data & Users</li>
              <li>✔️ Enterprise-Grade Security</li>
              <li>✔️ Custom Integrations</li>
              <li>✔️ Dedicated Account Manager</li>
            </ul>
            <button className="btn-secondary w-full">CTA</button>
          </div>
        </div>
      </section>

      <footer>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 px-10 py-20 bg-slate-800 text-white">
          <div>
            <h2 className="text-5xl">Neura</h2>
            <p className="muted-text text-sm mt-4">
              © 2026 Neura. All rights reserved.
            </p>
          </div>
          <div>
            <h3 className="text-2xl mb-3">Product</h3>
            <ul className="text-sm flex flex-col gap-3">
              <li>
                <a href="#">Dashboard</a>
              </li>
              <li>
                <a href="#">Analytics</a>
              </li>
              <li>
                <a href="#">AI Task Automation</a>
              </li>
              <li>
                <a href="#">Integrations</a>
              </li>
              <li>
                <a href="#">Pricing</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl mb-3">Company</h3>
            <ul className="text-sm flex flex-col gap-3">
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Press</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl mb-3">Resources</h3>
            <ul className="text-sm flex flex-col gap-3">
              <li>
                <a href="#">Help Center</a>
              </li>
              <li>
                <a href="#">Documentation</a>
              </li>
              <li>
                <a href="#">Community</a>
              </li>
              <li>
                <a href="#">API Reference</a>
              </li>
              <li>
                <a href="#">Guides & Tutorials</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl mb-3">Legal</h3>
            <ul className="text-sm flex flex-col gap-3">
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms of Service</a>
              </li>
              <li>
                <a href="#">Security</a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

export default LandingPage;
