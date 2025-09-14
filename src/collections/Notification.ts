import { CollectionConfig } from 'payload';

const Notification: CollectionConfig = {
  slug: 'notifications',
  access: {
    read: ({ req }) => !!req.user,    // ✅ Admins CAN view/read
    update: ({ req }) => !!req.user,   // ✅ Admins CAN update status
    delete: ({ req }) => !!req.user,   // ✅ Admins CAN delete
    create: ({ req }) => !req.user,    // ❌ Admins CANNOT create (no button)
                                       // ✅ Frontend CAN create (via API)
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'status', 'createdAt'],
    group: 'Admin',
    description: 'Messages received from the contact form',
  },
  fields: [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      label: 'Phone',
      type: 'text',
    },
    {
      name: 'message',
      label: 'Message',
      type: 'textarea',
      required: true,
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      defaultValue: 'unread',
      options: [
        { label: 'Unread', value: 'unread' },
        { label: 'Read', value: 'read' },
        { label: 'Responded', value: 'responded' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],
  timestamps: true,
};

export default Notification;