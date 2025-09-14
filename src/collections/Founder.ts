import { CollectionConfig } from 'payload';

export interface Skill {
  skill: string;
}

export interface Experience {
  role: string;
  company: string;
  time: string;
}

export interface Founder {
  id: string;
  name: string;
  description: string;
  image: string | number; // Reference to media document
  skills: Skill[];
  experience: Experience[];
  createdAt: string;
  updatedAt: string;
}

const Founder: CollectionConfig = {
  slug: 'founder',
  labels: {
    singular: 'Founder',
    plural: 'Founder',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => {
      return Boolean(user);
    },
    update: ({ req: { user } }) => Boolean(user),
    delete: () => false,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'description'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Founder\'s name',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Brief description about the founder',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'Founder\'s photo',
      },
    },
    {
      name: 'skills',
      type: 'array',
      // Removed required: true
      // Removed minRows: 1
      fields: [
        {
          name: 'skill',
          type: 'text',
          // Removed required: true
        },
      ],
      admin: {
        description: 'List of skills (optional)',
        initCollapsed: true,
      },
    },
    {
      name: 'experience',
      type: 'array',
      // Removed required: true
      // Removed minRows: 1
      fields: [
        {
          name: 'role',
          type: 'text',
          // Removed required: true
        },
        {
          name: 'company',
          type: 'text',
          // Removed required: true
        },
        {
          name: 'time',
          type: 'text',
          // Removed required: true
          admin: {
            description: 'Time period (e.g., "2020-22" or "Currently") - optional',
          },
        },
      ],
      admin: {
        description: 'Work experience entries (optional)',
        initCollapsed: true,
      },
    },
  ],
  hooks: {
    beforeOperation: [
      async ({ args, operation }) => {
        if (operation === 'delete') {
          throw new Error('Founder information cannot be deleted');
        }

        if (operation === 'create') {
          const existingFounder = await args.req.payload.find({
            collection: 'founder',
            limit: 1,
          });
          
          if (existingFounder.totalDocs > 0) {
            throw new Error('Only one founder entry can exist. Please edit the existing entry.');
          }
        }
      },
    ],
  },
  typescript: {
    interface: 'Founder',
  },
};

export default Founder;