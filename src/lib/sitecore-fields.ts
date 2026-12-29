export type SitecoreItem<TFields> = {
  id?: string;
  fields: TFields;
};

export const getListItems = <TFields>(
  list?: SitecoreItem<TFields>[] | { value?: unknown }
): SitecoreItem<TFields>[] => (Array.isArray(list) ? list : []);

export const isParamEnabled = (param?: string): boolean => param === 'true' || param === '1';
