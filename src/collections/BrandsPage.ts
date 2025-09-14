import { CollectionConfig } from 'payload';

const BrandsPage: CollectionConfig = {
  slug: 'BrandsSection',
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  admin: {
    useAsTitle: 'Title',
    defaultColumns: ['Title', 'Slug'],
    group: 'Content',
  },
  fields: [
    // Basic Information
    {
      type: 'row',
      fields: [
        {
          name: 'Title',
          label: 'Brand Title',
          type: 'text',
          required: true,
          admin: {
            description: 'The main title of the brand',
          },
        },
        {
          name: 'Slug',
          label: 'URL Slug',
          type: 'text',
          required: true,
          unique: true,
          admin: {
            description: 'URL-friendly version of the title (auto-generated if left empty)',
          },
        },
      ],
    },

    // Brand Logo
    {
      name: 'Logo',
      label: 'Brand Logo',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Upload a transparent logo (PNG or SVG recommended) that appears at the top of the brand page',
      },
    },

    // Main Image
    {
      name: 'Main Image',
      label: 'Main Image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'The main image that appears on the brand card and detail page',
      },
    },

    // Main Content
    {
      name: 'Content',
      label: 'Main Content',
      type: 'textarea',
      required: true,
      admin: {
        description: 'The main content/description of the brand',
      },
    },

    // Additional Content Sections
    {
      name: 'contentSections',
      label: 'Additional Content Sections',
      type: 'array',
      labels: {
        singular: 'Content Section',
        plural: 'Content Sections',
      },
      admin: {
        description: 'Add content sections with title, description and image',
      },
      fields: [
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          required: true,
          admin: {
            description: 'Title for this section (e.g., "Living Room", "Kitchen", "Master Bedroom")',
          },
        },
        {
          name: 'description',
          label: 'Section Description',
          type: 'textarea',
          required: true,
          admin: {
            description: 'Description for this section',
          },
        },
        {
          name: 'image',
          label: 'Section Image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          admin: {
            description: 'Image for this section',
          },
        },
      ],
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        // Auto-generate slug from title if not provided
        if (data.Title && !data.Slug) {
          data.Slug = data.Title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
        }
        return data;
      },
    ],
  },
};

export default BrandsPage;