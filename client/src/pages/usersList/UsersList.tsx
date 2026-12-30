import { Container } from "react-bootstrap";
import UsersTable from "../../components/UsersTable";
import { useEffect, useState } from "react";
import type { IUser } from "../../types/user.types";
import { useUsers } from "../../hooks/useUsers";

const UsersList = () => {
  const [users, setUsers] = useState<IUser[]>([]);
  const [selectedUsersIds, setSelectedUsersIds] = useState<string[]>([]);
  const {getUsers, blockUsers, unBlockUsers, deleteUsers, deleteUnverified, loading} = useUsers()

  const handleBlock = async () => {
    if (!selectedUsersIds.length) return;
    await blockUsers(selectedUsersIds);
    const data = await getUsers();
    setUsers(data);
    setSelectedUsersIds([]);
  };

  const handleUnBlock = async () => {
    if (!selectedUsersIds.length) return;
    await unBlockUsers(selectedUsersIds);
    const data = await getUsers();
    setUsers(data);
    setSelectedUsersIds([]);
  };

  const handleDelete = async () => {
    if (!selectedUsersIds.length) return;
    await deleteUsers(selectedUsersIds);
    const data = await getUsers();
    setUsers(data);
    setSelectedUsersIds([]);
  };

  const handleDeleteUnverified = async () => {
    if (!selectedUsersIds.length) return;
    await deleteUnverified();
    const data = await getUsers();
    setUsers(data);
    setSelectedUsersIds([]);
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
        loading={loading}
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