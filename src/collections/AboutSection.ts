import { CollectionConfig } from 'payload';

const AboutSection: CollectionConfig = {
  slug: 'AboutSection',
  access: {
    read: () => true,
    update: ({ req }) => !!req.user,
    
    // Rule 1: Allow creation only if no document exists
    create: async ({ req }) => {
      const { totalDocs } = await req.payload.find({
        collection: 'AboutSection',
        limit: 1,
      });
      return totalDocs === 0;
    },
    
    // Rule 2: Never allow deletion
    delete: () => false,
  },
  admin: {
    useAsTitle: 'description1',
  },
  fields: [
    {
      name: 'description1',
      label: 'Description 1',
      type: 'textarea',
      required: true,
      admin: {
        description: 'The main heading or first line of the about section.',
      },
    },
    {
      name: 'description2',
      label: 'Description 2',
      type: 'textarea',
      required: true,
      admin: {
        description: 'The main paragraph that follows the content title.',
      },
    },
    {
      name: 'image',
      label: 'Background Image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
  ],
};

export default AboutSection;