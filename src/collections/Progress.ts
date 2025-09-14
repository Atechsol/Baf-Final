import { CollectionConfig } from 'payload';

const Progress: CollectionConfig = {
  slug: 'progress',
  labels: {
    singular: 'Progress',  // Display name for single item
    plural: 'Progress',    // Display name for multiple items (keeps it singular)
  },
  access: {
    read: () => true, // Public read access
    create: () => false,
    update: ({ req: { user } }) => Boolean(user), // Only authenticated users can update
    delete: () => false, // Nobody can delete
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'design_projects_completed', 'client_satisfaction_rate', 'years_of_experience'],
   
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'Homepage Stats',
      admin: {
        readOnly: true, // Make title read-only after creation
        description: 'This field cannot be edited',
      },
    },
    {
      name: 'design_projects_completed',
      type: 'number',
      required: true,
      defaultValue: 0,
      min: 0,
      admin: {
        position: 'sidebar',
        description: 'Design projects completed (number only)',
      },
    },
    {
      name: 'client_satisfaction_rate',
      type: 'number',
      required: true,
      defaultValue: 0,
      min: 0,
      max: 100,
      admin: {
        position: 'sidebar',
        description: 'Client satisfaction rate % (0-100)',
      },
    },
    {
      name: 'years_of_experience',
      type: 'number',
      required: true,
      defaultValue: 0,
      min: 0,
      admin: {
        position: 'sidebar',
        description: 'Years of experience (number only)',
      },
    },
  ],
  hooks: {
    beforeOperation: [
      async ({ args, operation }) => {
        // Prevent deletion at the hook level as well
        if (operation === 'delete') {
          throw new Error('Progress entries cannot be deleted');
        }

        // Ensure only one progress entry exists
        if (operation === 'create') {
          const existingDocs = await args.req.payload.find({
            collection: 'progress',
            limit: 1,
          });
          
          if (existingDocs.totalDocs > 0) {
            throw new Error('Only one progress entry can exist. Please edit the existing entry.');
          }
        }
      },
    ],
  },
};

export default Progress;