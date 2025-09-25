import { femelleSchema } from '../schemas/femelle';
import { maleSchema } from '../schemas/male';
import { kittenSchema } from '../schemas/kitten';
import { litterSchema } from '../schemas/litter';
import { actualitesSchema } from '../schemas/actualites';
import { about } from '../schemas/about';

export const schemaTypes = [
  about,
  femelleSchema,
  maleSchema,
  kittenSchema,
  litterSchema,
  actualitesSchema,
];
