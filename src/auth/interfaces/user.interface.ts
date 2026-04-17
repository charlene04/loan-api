import { Role } from '../../common/enums/role.enum';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  password: string;
}
