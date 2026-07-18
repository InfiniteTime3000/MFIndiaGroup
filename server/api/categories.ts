const categories = [
    { title: 'Ultrasound Scanner', link: '/categories/ultrasound-scanner', image: 'https://picsum.photos/700/700?random=1' },
    { title: 'Medical Imaging', link: '/categories/medical-imaging', image: 'https://picsum.photos/700/700?random=2' },
    { title: 'Laboratory Equipment', link: '/categories/laboratory-equipment', image: 'https://picsum.photos/700/700?random=3' },
    { title: 'Infant Incubator', link: '/categories/infant-incubator', image: 'https://picsum.photos/700/700?random=4' },
    { title: 'Pathology Equipment', link: '/categories/pathology-equipment', image: 'https://picsum.photos/700/700?random=5' },
    { title: 'Autoclave & Water Distiller', link: '/categories/autoclave-water-distiller', image: 'https://picsum.photos/700/700?random=6' },
    { title: 'ENT Products', link: '/categories/ent-products', image: 'https://picsum.photos/700/700?random=7' },
    { title: 'ICU Equipment', link: '/categories/icu', image: 'https://picsum.photos/700/700?random=8' },
    { title: 'Dental Products', link: '/categories/dental-products', image: 'https://picsum.photos/700/700?random=9' },
    { title: 'O.R Equipment', link: '/categories/or-equipment', image: 'https://picsum.photos/700/700?random=10' },
    { title: 'Hospital Furniture', link: '/categories/hospital-furniture', image: 'https://picsum.photos/700/700?random=11' },
    { title: 'Optic Products', link: '/categories/optic-products', image: 'https://picsum.photos/700/700?random=12' },
];

export default defineEventHandler((event) => {
  return {
    categories
  };
});