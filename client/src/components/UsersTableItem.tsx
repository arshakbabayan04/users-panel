import type { ChangeEvent } from "react";
import type { TSetState } from "../types/user.types";
import type { IUser } from "../types/user.types";
import formatDate from "../utils/formateDate";
import { Badge } from "react-bootstrap";

type Props = {
  user: IUser
  selectedUsersIds: string[];
  setSelectedUsersIds: TSetState<string[]>;
};

const UsersTableItem = ({user, setSelectedUsersIds, selectedUsersIds}: Props) => {

  const status = user.isBlocked ? 'Blocked' : !user.verifiedAt ? 'Unverified' : 'Active';

  const handleCheck = (e: ChangeEvent<HTMLInputElement>) => {
    const id = e.currentTarget.value;
    setSelectedUsersIds((ids) => {
      if (ids.includes(id)) {
        return ids.filter((oldId) => oldId !== id)
      }
      return [...ids, id]
    })
  }

  return ( 
    <tr>
      <th scope="row">
        <input 
          className="form-check-input" 
          type="checkbox" 
          id={`user-${user.id}`} 
          value={user.id}
          checked={selectedUsersIds.includes(user.id)}
          onChange={handleCheck}
          style={{ cursor: "pointer" }}
        />
      </th>
      <td>{user.username}</td>
      <td>{user.email}</td>
      <td>
        <Badge
          bg={
            user.isBlocked
              ? "danger"
              : !user.verifiedAt
                ? "warning"
                : "success"
          }
          className="fw-medium"
        >
          {status}
        </Badge>
      </td>
      <td>{formatDate(user.lastLoginAt)}</td>
    </tr>
  );
}
 
export default UsersTableItem;