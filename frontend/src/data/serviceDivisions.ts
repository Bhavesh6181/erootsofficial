import { CatalogService, serviceCatalog } from './serviceCatalog'

const existing = (slug: string) => serviceCatalog.find(service => service.slug === slug)!
const entry = (slug: string, title: string, description: string, image: string, features: string[]): CatalogService => ({
  slug, title, description, image, features, icon: '', categories: [],
})

export const serviceDivisions = [
  {
    id: 'it-services',
    title: 'IT Services',
    description: 'Web, application and digital development.',
    services: [
      entry('website-development', 'Website Development', 'Responsive websites built around your content, audience and business requirements.', existing('web-app-development').image, ['Web Design', 'Frontend Development']),
      entry('application-development', 'App Development', 'Custom web and mobile applications designed around your users and workflows.', existing('web-app-development').image, ['Application Development', 'Backend Services']),
      entry('other-it-services', 'Other', 'Discuss your other IT requirements with the Eroots team.', '/images/engineering-detail.jpg', ['IT Consulting']),
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    description: 'Property automation and engineering solutions.',
    services: [
      entry('private-property-automation', 'Private Property Automation', 'Connected controls for private properties, including lighting, monitoring and automated routines.', '/images/esp8266-nodemcu.jpg', ['Smart Controls', 'IoT Integration']),
      entry('engineering-solutions', 'Engineering Solutions', 'Custom engineering support for embedded systems, connected devices and hardware integration.', '/images/engineering-detail.jpg', ['Embedded Systems', 'IoT Solutions']),
      entry('trading', 'Trading', 'Discuss electronic component sourcing and supply requirements for your engineering project.', '/images/breadboard.jpg', ['Components', 'Sourcing']),
      { ...existing('pcb-design'), title: 'Design to Fabrication of PCBs' },
      existing('vlsi-design'),
    ],
  },
  {
    id: 'mechanical',
    title: 'Mechanical',
    description: 'Mechanical design, modeling and fabrication.',
    services: [
      entry('3d-modeling', '3D Modeling', 'Create 3D CAD models of mechanical parts and assemblies for design review and prototyping.', '/images/service-mechanical.jpg', ['3D CAD', 'Assemblies']),
      entry('3d-printing', 'Design to Fabrication of 3D Printing', 'Prepare mechanical designs for 3D printing, from model development through prototype fabrication.', '/images/service-mechanical.jpg', ['Additive Manufacturing', 'Prototyping']),
    ],
  },
]

export const divisionServices = serviceDivisions.flatMap(division => division.services)
