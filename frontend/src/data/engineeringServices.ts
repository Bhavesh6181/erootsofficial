import { Service } from '../types'

export const engineeringServices: (Service & { slug: string; image: string })[] = [
  {
    slug: 'vlsi-design', title: 'VLSI Design', icon: '', image: '/images/service-vlsi.jpg',
    description: 'Digital integrated circuit design, including RTL development, functional verification and design analysis for semiconductor systems.',
    features: ['RTL Design', 'Functional Verification', 'Design Analysis'],
  },
  {
    slug: 'mechanical-engineering', title: 'Mechanical Engineering', icon: '', image: '/images/service-mechanical.jpg',
    description: 'Mechanical product and part design with 3D CAD modeling, assembly development, material selection and prototype planning to turn concepts into practical designs.',
    features: ['3D CAD Modeling', 'Mechanical Design', 'Prototyping'],
  },
]
