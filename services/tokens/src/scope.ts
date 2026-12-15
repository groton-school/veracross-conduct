import * as Veracross from '@groton/veracross-api';

export const scope = [
  Veracross.Data.Behavior.LIST_SCOPE,
  Veracross.Data.Academics.Config.GradingPeriods.LIST_SCOPE,
  Veracross.Data.Students.READ_SCOPE
].join(' ');