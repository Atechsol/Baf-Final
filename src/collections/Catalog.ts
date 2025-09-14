import { CollectionConfig } from 'payload';

const Catalog: CollectionConfig = {
  slug: 'catalog',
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
          label: 'Title',
          type: 'text',
          required: true,
          admin: {
            description: 'The main title of the catalog item',
          },
        },
        {
          name: 'Slug',
          label: 'URL Slug',
          type: 'text',
          required: true,
          unique: true,
          admin: {
            description: 'URL-friendly version (auto-generated if left empty)',
          },
        },
      ],
    },

    // Team Quote
    {
      name: 'Team quote',
      label: 'Team Quote',
      type: 'textarea',
      admin: {
        description: 'Optional quote to display under the title',
      },
    },

    // Main Image
    {
      name: 'Image',
      label: 'Main Image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'The primary image for this catalog item',
      },
    },

    // Dynamic Image Gallery
    {
      name: 'imageGallery',
      label: 'Image Gallery',
      type: 'array',
      labels: {
        singular: 'Gallery Image',
        plural: 'Gallery Images',
      },
      admin: {
        description: 'Add as many images as needed for the gallery',
      },
      fields: [
        {
          name: 'image',
          label: 'Image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },

    // Content 2 - Details Section with dynamic subheadings
    {
      name: 'Content 2',
      label: 'Details Section',
      type: 'group',
      admin: {
        description: 'Details section that appears after the image grid',
      },
      fields: [
        {
          name: 'heading',
          label: 'Section Heading',
          type: 'text',
          defaultValue: 'Details',
          admin: {
            description: 'Main heading for this section (default: Details)',
          },
        },
        {
          name: 'subsections',
          label: 'Subsections',
          type: 'array',
          labels: {
            singular: 'Subsection',
            plural: 'Subsections',
          },
          admin: {
            description: 'Add multiple subsections with subheading and content',
          },
          fields: [
            {
              name: 'subheading',
              label: 'Subheading',
              type: 'text',
              required: true,
              admin: {
                description: 'Subheading for this detail',
              },
            },
            {
              name: 'content',
              label: 'Content',
              type: 'textarea',
              required: true,
              admin: {
                description: 'Content for this subsection',
              },
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        // Only auto-generate slug from title if not provided
        if (data.Title && !data.Slug) {
          data.Slug = data.Title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
        }
        
        // Don't transform data here - let it save as is
        return data;
      },
    ],
    afterRead: [
      ({ doc }) => {
        // Transform data only when reading for backward compatibility
        const transformed = { ...doc };
        
        // Transform Content 2 structure to HTML string for frontend
        if (transformed['Content 2'] && typeof transformed['Content 2'] === 'object') {
          let html = `<h2>${transformed['Content 2'].heading || 'Details'}</h2>`;
          if (transformed['Content 2'].subsections && transformed['Content 2'].subsections.length > 0) {
            transformed['Content 2'].subsections.forEach((sub: { subheading: string; content: string }) => {
              html += `<h3>${sub.subheading}</h3><p>${sub.content}</p>`;
            });
          }
          transformed['Content 2_formatted'] = html;
        }
        
        // Map imageGallery array to Image 2, Image 3, etc. for backward compatibility
        if (transformed.imageGallery && Array.isArray(transformed.imageGallery)) {
          transformed.imageGallery.forEach((item: { image: any }, index: number) => {
            transformed[`Image ${index + 2}`] = item.image;
          });
        }
        
        return transformed;
      },
    ],
  },
};

export default Catalog;