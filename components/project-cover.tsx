'use client';

import { motion } from 'framer-motion';

interface CoverProps {
  name: string;
}

const images: Record<string, string> = {
  'ILS Customs': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoWvUuk2cwBzaPD46-4BNQwxwAwBidkUoMn6JWl7J79w&s=10',
  'Shiper Store': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyUKVkcRAvqj9z6xEeGchrYJxUf5jzUWUAfaIJV20ZEA&s=10',
  'Phinnovate': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeJaU363qVjhAtLIKXpJV0HkicC7Le43pOwvNfB94Azw&s=10',
  'Clavix Solution': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfA8oxV2eCqa-Jb_K96cqID5rznJCGAVDKqCS3CZLCBxxyfUgLNfTDm1BE&s=10',
};

export default function ProjectCover({ name }: CoverProps) {
  const image = images[name];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 overflow-hidden group"
    >

      <img
        src={image}
        alt={name}
        className="
          w-full 
          h-full 
          object-cover
          transition-transform
          duration-500
          group-hover:scale-105
        "
      />

      {/* Only hover effect */}
      <div
        className="
          absolute inset-0
          bg-black/0
          group-hover:bg-black/20
          transition-all
          duration-300
        "
      />

    </motion.div>
  );
}