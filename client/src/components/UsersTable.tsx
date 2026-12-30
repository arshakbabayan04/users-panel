import { Card, Container } from "react-bootstrap";
import type { IUser } from "../types/user.types";
import UsersTableItem from "./UsersTableItem";
import type { TSetState } from "../types/user.types";
import UsersToolBar from "./UsersToolBar";
import { useHttp } from "../hooks/http.hook";

type Props = {
  users: IUser[];
  selectedUsersIds: string[];
  handleBlock: () => Promise<void>;
  handleUnBlock: () => Promise<void>;
  handleDelete: () => Promise<void>;
  handleDeleteUnverified: () => Promise<void>;
  setSelectedUsersIds: TSetState<string[]>;
  loading: boolean
};

const UsersTable = ({
  users, 
  setSelectedUsersIds, 
  selectedUsersIds, 
  handleBlock, 
  handleUnBlock, 
  handleDelete,
  handleDeleteUnverified,
  loading
  }: Props) => {

  const handleCheckAll = () => {
    setSelectedUsersIds((prevIds) => {
      if (users.every((user) => prevIds.includes(user.id))) {
        return []
      } 
      return users.map((user) => user.id);
    })
  }

  return (
    <Container className="min-vh-100 d-flex flex-column align-items-start justify-content-center py-5">
      <div className="text-start mb-4">
        <h2 className="fw-semibold mb-1">Users Panel</h2>
        <p className="text-secondary mb-0">
          Manage users and account statuses
        </p>
      </div>
      <Card className="w-100 mx-auto shadow-sm overflow-hidden border-0">
          <UsersToolBar 
            handleBlock={handleBlock} 
            handleUnBlock={handleUnBlock} 
            handleDelete={handleDelete}
            handleDeleteUnverified={handleDeleteUnverified}
            selectedUsersIds={selectedUsersIds}
          />
        <Card.Body className="p-4">
          {loading ? <div className="spinner-border text-primary ms" role="status">
            <span className="visually-hidden">Loading...</span>
          </div> : null}
          {users ?
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">
                      <input 
                        className="form-check-input" 
                        type="checkbox"
                        checked={users.length > 0 && users.every((user) => selectedUsersIds.includes(user.id))}
                        onChange={handleCheckAll}
                        style={{ cursor: "pointer" }}
                    />
                    </th>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Status</th>
                    <th scope="col">Last login time</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    users && users.map((user) => (
                      <UsersTableItem 
                        key={user.id} 
                        user={user} 
                        selectedUsersIds={selectedUsersIds} 
                        setSelectedUsersIds={setSelectedUsersIds}/>
                    ))
                  }
                </tbody>
              </table>
            </div>
          : null}
        </Card.Body>
      </Card>
    </Container> 
  );
}
 
export default UsersTable;