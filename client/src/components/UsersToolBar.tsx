import { Lock, Unlock, Trash2, BroomSparkles } from "lucide-react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router";
import type { IUser } from "../types/user.types";

type Props = {
  handleBlock: () => Promise<void>;
  handleUnBlock: () => Promise<void>;
  handleDelete: () => Promise<void>;
  handleDeleteUnverified: () => Promise<void>;
  selectedUsersIds: string[];
};

const UsersToolBar = ({
  handleBlock, 
  handleUnBlock, 
  handleDelete,
  handleDeleteUnverified,
  selectedUsersIds
  }: Props) => {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login")
  }

  const isSelectionEmpty = selectedUsersIds.length === 0;

  return ( 
    <nav className="navbar px-4 navbar-light bg-light d-flex justify-content-start gap-2">
      <Button 
        variant="outline-primary"
        className="btn btn-outline-primary d-flex align-items-center gap-1 px-2 toolbar-tooltip" 
        data-tooltip="Block selected users"
        disabled={isSelectionEmpty}
        title="Block selected users"
        onClick={handleBlock}  
      >
        <Lock size={18} strokeWidth={2}/>
        Block
      </Button>
      <Button 
        variant="outline-primary"
        className="px-2 toolbar-tooltip" 
        data-tooltip="Unblock selected users"
        disabled={isSelectionEmpty}
        title="Unblock selected users"
        onClick={handleUnBlock}
      >
        <Unlock size={18} strokeWidth={2}/>
      </Button>
      <Button 
        variant="outline-danger"
        className="px-2 toolbar-tooltip"
        data-tooltip="Delete selected users" 
        disabled={isSelectionEmpty}
        title="Delete selected users"
        onClick={handleDelete}
      >
        <Trash2 size={18} strokeWidth={2}/>
      </Button>
      <Button 
        variant="outline-danger"
        className="px-2 toolbar-tooltip" 
        data-tooltip="Delete unverified users" 
        disabled={isSelectionEmpty}
        title="Delete unverified users"
        onClick={handleDeleteUnverified}  
      >
        <BroomSparkles size={18} strokeWidth={2}/>
      </Button>
      <Button 
        variant="outline-danger"
        className="ms-auto"  
        onClick={handleLogout}>
        Logout
      </Button>
    </nav>
  );
}
 
export default UsersToolBar;