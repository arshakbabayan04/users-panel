import { Lock, Unlock, Trash2, BroomSparkles } from "lucide-react";

type Props = {
  handleBlock: () => Promise<void>
  handleUnBlock: () => Promise<void>
};

const UsersToolBar = ({handleBlock, handleUnBlock}: Props) => {
  return ( 
    <nav className="navbar px-4 navbar-light bg-light d-flex justify-content-start gap-2">
      <button 
        className="btn btn-outline-primary d-flex align-items-center gap-1 px-2" 
        type="submit"
        onClick={handleBlock}  
      >
        <Lock size={18} strokeWidth={2}/>
        Block
      </button>
      <button 
        className="btn btn-outline-primary px-2" 
        type="submit"
        onClick={handleUnBlock}
      >
        <Unlock size={18} strokeWidth={2}/>
      </button>
      <button 
        className="btn btn-outline-danger px-2" 
        type="submit">
        <Trash2 size={18} strokeWidth={2}/>
      </button>
      <button 
        className="btn btn-outline-danger px-2" 
        type="submit">
        <BroomSparkles size={18} strokeWidth={2}/>
      </button>
    </nav>
  );
}
 
export default UsersToolBar;