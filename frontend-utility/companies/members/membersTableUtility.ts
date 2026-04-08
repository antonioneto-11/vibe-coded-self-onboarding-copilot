import type {Columns} from 'Store/common/ColumnArrangementStore';

export const DEFAULTCOLUMNS: Columns[] = [
  {id: 0, key: 'first_name', label: 'Name', type: 'text'},
  {id: 1, key: 'email', label: 'Email', type: 'text'},
  {id: 2, key: 'status', label: 'Status', type: 'text'},
  {id: 3, key: 'tags', label: 'Tags', type: 'text'},
  {id: 4, key: 'notes', label: 'Notes', type: 'text'},
];

export const COLUMNSOPTIONS: Columns[] = [
  {id: 0, key: 'first_name', label: 'Name', type: 'text'},
  {id: 1, key: 'email', label: 'Email', type: 'text'},
  {id: 2, key: 'status', label: 'Status', type: 'text'},
  {id: 3, key: 'tags', label: 'Tags', type: 'text'},
  {id: 4, key: 'notes', label: 'Notes', type: 'text'},
  {id: 5, key: 'additional_email', label: 'Additional Email', type: 'text'},
  {id: 6, key: 'id', label: 'ID', type: 'number'},
];
