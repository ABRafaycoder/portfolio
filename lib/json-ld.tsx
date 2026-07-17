export function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Abdul Rafay Rizwan',
    jobTitle: 'Full Stack Web Developer',
    email: 'rafayrizwan414@gmail.com',
    telephone: '03022750591',
    url: 'https://abdulrafayrizwan.com',
    sameAs: [
      'https://github.com/ABRafaycoder',
      'https://www.linkedin.com/in/abrafay0/',
      'https://www.behance.net/abdulrafay0',
    ],
    knowsAbout: [
      'Full Stack Development',
      'App Development',
      'Graphic Design',
      'Digital Marketing',
      'React',
      'Next.js',
      'Node.js',
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'SZABIST University',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
