import {
  OctagonAlert,
  Square,
  SquareCheck,
  SquareMinus,
  Trash2,
  ArchiveRestore,
  CornerUpLeft,
  X,
} from "lucide-react";
// import { EmailProps } from "../../interfaces/EmailProps";
import { useMail } from "../../context/MailContext";
import type { Mail } from "../../context/MailContext";
import Modal from "react-modal";
import { useState } from "react";

const customStyles = {
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    zIndex: 1000,
  },
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
    width: "75%",
    padding: "1.5rem",
    borderRadius: "8px",
  },
};

interface MailContentProps {
  emails: Mail[];
  toogleCheck: (action: string, mail: Mail) => void;
  emailAction: (action: string) => void;
}

const MailContent: React.FC<MailContentProps> = ({
  emails,
  toogleCheck,
  emailAction,
}) => {
  const { state, dispatch } = useMail();
  const [modalIsOpen, setIsOpen] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState<Mail>();

  const fieldMap = {
    read: "read",
    saved: "saved",
    archived: "archived",
    deleted: "deleted",
    spam: "spam",
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <div className="h-full mt-4 ml-6">
      {state.mails.length > 0 ? (
        <div className="flex flex-row justify-start ">
          <SquareMinus
            size={28}
            className="mr-4 cursor-pointer"
            onClick={() =>
              dispatch({
                type: "RESET",
              })
            }
          />
          <ArchiveRestore
            size={28}
            className="cursor-pointer mr-4"
            onClick={() => emailAction(fieldMap.archived)}
          />
          <OctagonAlert
            size={30}
            strokeWidth={2.25}
            className="mr-4 cursor-pointer"
            onClick={() => emailAction(fieldMap.spam)}
          />
          <Trash2
            size={28}
            className="mr-4 cursor-pointer"
            onClick={() => emailAction(fieldMap.deleted)}
          />
        </div>
      ) : (
        <div className="flex flex-row">
          <Square
            size={28}
            onClick={() =>
              dispatch({
                type: "ADD_ALL",
                payload: emails,
              })
            }
            className="cursor-pointer"
          />
        </div>
      )}
      <table className="mt-4 w-[95%]">
        <tbody>
          {emails.length > 0 &&
            emails.map((email: Mail) => {
              const isInPending = state.mails.filter(
                (mailInPending) => mailInPending.id === email.id
              );
              return (
                <tr
                  key={email.id}
                  onClick={() => {
                    setSelectedEmail(email);
                    setIsOpen(!modalIsOpen);
                  }}
                >
                  <th className="w-[2%] cursor-pointer">
                    {isInPending.length > 0 ? (
                      <SquareCheck
                        size={28}
                        color="#696969"
                        strokeWidth={2.25}
                        onClick={() => toogleCheck("remove", email)}
                      />
                    ) : (
                      <Square
                        size={28}
                        color="#999494"
                        strokeWidth={2.25}
                        onClick={() => toogleCheck("add", email)}
                      />
                    )}
                  </th>

                  <td className="w-[25%] text-start pl-4">{email.email}</td>
                  <td className="w-[60%] pl-4">{email.subject}</td>
                  <td className="w-[15%] text-end">
                    {new Date(email.createdAt).toLocaleString("fr-FR", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
      >
        <X className="absolute top-4 right-4 cursor-pointer" onClick={() => closeModal()} />
        <h1>{selectedEmail?.subject}</h1>
        <div className="mt-3 relative flex flex-row">
          <p>
            {selectedEmail?.email} &#60;{selectedEmail?.email}&#62;
          </p>
          <a href={`mailto:${selectedEmail?.email}`}><CornerUpLeft className="absolute top-0 right-0 cursor-pointer"/></a>
        </div>
        <p className="mt-3">{selectedEmail?.html}</p>
      </Modal>
    </div>
  );
};

export default MailContent;
