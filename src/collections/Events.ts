import { CollectionConfig } from 'payload';

const Events: CollectionConfig = {
  slug: 'events',
  access: {
    read: () => true, // Public can read events   
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'category', 'status'],
    group: 'Content',
  },
  fields: [
    // Basic Information
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'The main title of the event'
      }
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
        description: 'URL-friendly version of the title'
      }
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Short description of the event'
      }
    },
    {
      name: 'content',
      type: 'textarea', // Changed from 'richText' to 'textarea'
      admin: {
        description: 'Detailed content about the event',
        rows: 10, // Make it larger for more content
      }
    },
    
    // Date and Time
    {
      name: 'date',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        description: 'Event start date and time'
      }
    },
    {
      name: 'endDate',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        description: 'Event end date and time'
      }
    },
    
    // Location and Registration
    {
      name: 'location',
      type: 'text',
      required: true,
      admin: {
        description: 'Physical location or "Online Webinar"'
      }
    },
    {
      name: 'registrationLink',
      type: 'text',
      admin: {
        description: 'External registration URL'
      }
    },
    
    // Event Details
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Conference', value: 'conference' },
        { label: 'Workshop', value: 'workshop' },
        { label: 'Exhibition', value: 'exhibition' },
        { label: 'Webinar', value: 'webinar' },
        { label: 'Forum', value: 'forum' },
      ],
      admin: {
        position: 'sidebar',
      }
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'upcoming',
      options: [
        { label: 'Upcoming', value: 'upcoming' },
        { label: 'Ongoing', value: 'ongoing' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      admin: {
        position: 'sidebar',
      }
    },
    
    // Main Image
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'Main event image'
      }
    },
    
    // Speakers Array
    {
      name: 'speakers',
      type: 'array',
      labels: {
        singular: 'Speaker',
        plural: 'Speakers',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'role',
          type: 'text',
          required: true,
          admin: {
            description: 'Speaker\'s title or position'
          }
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Speaker profile image'
          }
        },
      ],
      admin: {
        description: 'List of speakers for this event'
      }
    },
    
    // Deprecated field (kept for backward compatibility)
    {
      name: 'event_name',
      type: 'text',
      admin: {
        hidden: true, // Hide in admin but keep for backward compatibility
      }
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        // Auto-generate slug from title if not provided
        if (data.title && !data.slug) {
          data.slug = data.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
        }
        
        // For backward compatibility: copy title to event_name if not set
        if (data.title && !data.event_name) {
          data.event_name = data.title;
        }
        
        return data;
      },
    ],
  },
};

export default Events;