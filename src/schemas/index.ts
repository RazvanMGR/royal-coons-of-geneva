import { femelleSchema } from './femelle';
import { maleSchema } from './male';
import { kittenSchema } from './kitten';
import { litterSchema } from './litter';
import { actualitesSchema } from './actualites';
import { siteSettingsSchema } from './siteSettings';
import { about } from './about';

export const schemaTypes = [
  siteSettingsSchema,
  about,
  femelleSchema,
  maleSchema,
  kittenSchema,
  litterSchema,
  actualitesSchema,
];
