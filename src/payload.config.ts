import path from 'path';
import { buildConfig } from 'payload';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import dotenv from 'dotenv'; 

dotenv.config();

import Users from './collections/Users';
import Events from './collections/Events';
import Media from './collections/Media';
import Catalog from './collections/Catalog';
import Message from './collections/Message';
import Partner from './collections/Partner';
import Service from './collections/Service';
import Team from './collections/Team';
import Testimonial from './collections/Testimonial';
import AboutSection from './collections/AboutSection';
import Progress from './collections/Progress';
import Founder from './collections/Founder';  
import BrandsPage from './collections/BrandsPage';
import Notification from './collections/Notification';
export default buildConfig({
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
  db: mongooseAdapter({
    url: process.env.MONGODB_URI as string,   
  }),
  secret: process.env.PAYLOAD_SECRET as string,
  collections: [
    Users,
    Events,
    Media,
    Catalog,
    Message,
    Partner,
    Service,
    Team,
    Testimonial,
    AboutSection,
    Progress,
    Founder,
    BrandsPage,
    Notification
  ],
});