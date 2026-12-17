import { Veracross } from '@delegated-token/veracross';

export const scope = [
  Veracross.Data.Students.LIST_SCOPE,
  Veracross.Data.Relationships.LIST_SCOPE,
  Veracross.Data.Students.READ_SCOPE,
  Veracross.Data.Academics.Config.GradingPeriods.LIST_SCOPE,
  Veracross.Data.Behavior.LIST_SCOPE
].join(' ');
