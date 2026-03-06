import { FaPencilAlt } from 'react-icons/fa';
import { FaRegTrashCan } from 'react-icons/fa6';
import { RiInboxArchiveFill, RiInboxUnarchiveFill } from 'react-icons/ri';
import { Link } from 'react-router';

function ButtonAction({
  id,
  archived = false,
  handleArchiveNote,
  handleDeleteNote,
}) {
  return (
    <div className="relative bottom-0 flex items-center gap-2 pt-3 border-t border-gray-200">
      <Link
        to={`/notes/${id}`}
        className="p-2 transition-colors duration-200 bg-green-200 rounded-lg cursor-pointer hover:bg-green-300 hover:-translate-y-0.5"
      >
        <FaPencilAlt />
      </Link>

      <button
        className="p-2 transition-colors duration-200 bg-indigo-200 rounded-lg cursor-pointer hover:bg-indigo-300 hover:-translate-y-0.5 "
        onClick={handleArchiveNote}
      >
        {archived ? <RiInboxUnarchiveFill /> : <RiInboxArchiveFill />}
      </button>

      <button
        className="p-2 transition-colors duration-200 bg-red-200 rounded-lg cursor-pointer hover:bg-red-300 hover:-translate-y-0.5"
        onClick={handleDeleteNote}
      >
        <FaRegTrashCan />
      </button>
    </div>
  );
}

export default ButtonAction;
