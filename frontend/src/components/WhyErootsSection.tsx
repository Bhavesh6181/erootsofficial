import { WhyConnections, WhyIllustration } from './WhyErootsArt'

export default function WhyErootsSection() {
  return <section className="site-section why-section" aria-label="Why Eroots">
    <div className="site-container why-layout">
      <div className="why-intro"><h2>Connected <em>engineering.</em></h2>
        <p>Explore the connection between physical hardware and digital systems, from prototype to delivery.</p>
      </div>
      <WhyConnections />
      <div className="why-list">
        {[
          { title: 'Hardware and software', copy: 'Explore component sourcing, embedded development and digital systems together.', tags: ['Embedded Systems', 'Sourcing', 'Hardware-Software Design'] },
          { title: 'From design to delivery', copy: 'Discuss your requirements across design, prototyping, testing and delivery.', tags: ['Prototyping', 'Design Review', 'Testing'] },
          { title: 'Project-focused support', copy: 'Connect with the team to scope the engineering work your project needs.', tags: ['Project Scoping', 'Engineering Support', 'Deliverables'] },
        ].map((item, index) => <article key={item.title}>
          <span className="why-number">0{index + 1}</span>
          <div><p className="why-label">{item.title}</p><h3>{item.title}</h3><p>{item.copy}</p>
            <div className="why-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </div>
          <WhyIllustration index={index} />
        </article>)}
      </div>
    </div>
  </section>
}
