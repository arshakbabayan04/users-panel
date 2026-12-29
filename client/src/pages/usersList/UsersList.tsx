import { Container } from "react-bootstrap";
import UsersTable from "../../components/UsersTable";
import { useEffect, useState } from "react";
import type { IUser } from "../../types/user.types";
import { useUsers } from "../../hooks/useUsers";

const UsersList = () => {
  const [users, setUsers] = useState<IUser[]>([]);
  const [selectedUsersIds, setSelectedUsersIds] = useState<string[]>([]);
  const {getUsers, blockUsers, unBlockUsers, deleteUsers, deleteUnverified} = useUsers()

  const handleBlock = async () => {
    await blockUsers(selectedUsersIds);
    const data = await getUsers();
    setUsers(data);
  };

  const handleUnBlock = async () => {
    await unBlockUsers(selectedUsersIds);
    const data = await getUsers();
    setUsers(data);
  };

  const handleDelete = async () => {
    await deleteUsers(selectedUsersIds);
    const data = await getUsers();
    setUsers(data);
  };

  const handleDeleteUnverified = async () => {
    await deleteUnverified();
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    const fetchData = async () => {
      const data: IUser[] = await getUsers();
      setUsers(data)
    }

    fetchData();
  }, [])
  
  return ( 
    <Container>
      <UsersTable 
        users={users} 
        setSelectedUsersIds={setSelectedUsersIds} 
        selectedUsersIds={selectedUsersIds}
        handleBlock={handleBlock}
        handleUnBlock={handleUnBlock}
        handleDelete={handleDelete}
        handleDeleteUnverified={handleDeleteUnverified}
      />
    </Container>
  );
}
 
export default UsersList;