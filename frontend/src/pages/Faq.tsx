import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Diamond, Plus, Star } from 'lucide-react'

const groups = [
  {
    title: 'IT and software development',
    questions: [
      ['What is custom software development?', 'Custom software is designed around a specific business process or user need. A typical project moves from requirements and design through development, testing and deployment.'],
      ['What is the difference between a website and a web application?', 'A website primarily presents information. A web application lets users perform tasks such as managing data, booking appointments or working in a dashboard.'],
      ['How do I choose between a web app and a mobile app?', 'Consider where users work, whether they need offline access or device features, and your maintenance budget. A web app runs in a browser, while a mobile app can be installed on a device.'],
      ['How can I protect a software application?', 'Use secure authentication, limit access to what each user needs, encrypt sensitive data and keep dependencies updated. Security reviews and testing should continue after launch.'],
    ],
  },
  {
    title: 'Hardware and connected systems',
    questions: [
      ['What is an embedded system?', 'An embedded system is a computer built into a device to perform a specific task, such as reading a sensor or controlling a motor. It usually combines hardware with dedicated firmware.'],
      ['What is IoT and how does it work?', 'Internet of Things devices collect data or respond to commands through a network. Sensors, connectivity, software and dashboards can work together to monitor or control equipment.'],
      ['What is PCB design?', 'PCB design turns a circuit schematic into a layout of components and copper connections on a printed circuit board. The layout must account for electrical, mechanical and manufacturing requirements.'],
      ['When should I prototype a hardware product?', 'A prototype helps validate circuit behavior, fit and usability before production. Early prototypes can reveal design changes while they are easier to make.'],
      ['What is the difference between automation and IoT?', 'Automation performs tasks with limited manual intervention. IoT connects devices to exchange data. A system can use both, such as a connected sensor that triggers an automated response.'],
    ],
  },
  {
    title: 'Planning a project with Eroots',
    questions: [
      ['What should I include in a project inquiry?', 'Share the problem you want to solve, the intended users, key requirements, your preferred timeline and any existing designs or components. It is fine to start with an early idea.'],
      ['Can I ask about electronic components?', 'Yes. Browse the component store for available listings or use Contact Us to ask about a part, its specifications or compatibility.'],
      ['How long will my project take?', 'Timing depends on the scope, hardware availability, testing and review requirements. Share your target dates with the team so they can discuss a realistic plan with you.'],
      ['How can I contact Eroots?', 'Use the Contact Us page to send your requirements or find the team’s email and phone details.'],
    ],
  },
  {
    title: 'Electronic Components & Store',
    questions: [
      ['How can I find a component?', 'Use the category filters in the store to browse available products. Open a product to review its description, specifications and availability.'],
      ['Can I ask about component compatibility?', 'Yes. Send the part number, relevant specifications and your intended application through Contact Us so the team can review your question.'],
    ],
  },
  {
    title: 'Payments & Ordering',
    questions: [
      ['How do I place an order?', 'Open a product, add the required quantity to your cart and continue to checkout. Available payment options are shown during checkout.'],
      ['Where can I check my orders?', 'Sign in and open My orders to view orders associated with your account. Contact Eroots if you need help with an order.'],
    ],
  },
  {
    title: 'Account & Security',
    questions: [
      ['How do I sign in?', 'Open Login and enter your account email and password. If Google sign-in is available, you can also use that option.'],
      ['What if I cannot access my account?', 'Contact Eroots support with your account email and a description of the issue. Never share your password or verification codes.'],
    ],
  },
  {
    title: 'Support & Deliverables',
    questions: [
      ['What deliverables can I request?', 'Deliverables depend on the agreed project scope. Discuss documentation, source files, designs, prototypes and handover requirements with the team before work begins.'],
      ['How do I request project support?', 'Use Contact Us and include your project details, the issue you are seeing and any relevant references.'],
    ],
  },
]

export default function Faq() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<string | null>(null)
  const categories = [{ title: 'Top Queries', questions: groups.slice(0, 3).flatMap(group => group.questions) }, ...groups]
  const group = categories[active]
  return <div className="faq-page">
    <Helmet><title>IT FAQs | Eroots Technology</title><meta name="description" content="Answers to common questions about software, embedded systems, PCB design, IoT and planning an engineering project." /></Helmet>
    <div className="faq-content">
      <header className="faq-heading">
        <h1>Frequently Asked Questions</h1>
        <div><span>Still need help?</span><Link className="faq-contact-link" to="/contact">Contact Us</Link></div>
      </header>
      <div className="faq-layout">
        <nav className="faq-categories" aria-label="FAQ categories">
          {categories.map((category, index) => <button type="button" key={category.title} aria-pressed={active === index}
            onClick={() => { setActive(index); setOpen(null) }}>
            {index === 0 ? <Star size={16} /> : <Diamond size={16} />} <span>{category.title}</span>
          </button>)}
        </nav>
        <section className="faq-answers">
          <h2>{group.title}</h2>
          <div className="faq-intro"><p>Explore common questions about IT, engineering, hardware, and working with Eroots.</p>
            <Link className="faq-contact-link" to="/contact">Contact Us</Link></div>
          <div className="faq-list">{group.questions.map(([question, answer]) => <div className="faq-item" key={question}>
            <button type="button" aria-expanded={open === question} onClick={() => setOpen(open === question ? null : question)}>
              <span>{question}</span><Plus size={17} aria-hidden="true" />
            </button>
            {open === question && <p>{answer}</p>}
          </div>)}</div>
        </section>
      </div>
    </div>
  </div>
}
